//! Atlas's own sync over the network: the server's copy as a round sees it ([`Server`], the [`Far`] of sync_round.rs)
//! and what the server does when asked (the `/api/lease/{list,piece,part,put,drop}` handlers in server.rs).
//!
//! A file travels in pieces, so its size does not matter: neither side holds it whole in memory, and one cut off goes
//! on where it stopped. It is put in its place only when every byte is there and hashes to the version announced, and
//! only on top of the version the sender saw. Changes go through the vault's leases, so a save on the server and a round
//! never write one file at once.
use crate::lease::{Answer, Leases};
use crate::mirror_guard::{as_holder, Holding, Remote, HOLD};
use crate::sync_disk::{travels, Folder};
use crate::sync_plan::Copy;
use crate::sync_round::{Did, Far, Outcome};
use crate::vault_write::{cache, incoming, locked, ContentHash};
use crate::{Error, Result};
use base64::Engine;
use serde::{Deserialize, Serialize};
use std::collections::HashSet;
use std::io::{Read, Seek, SeekFrom};
use std::path::{Path, PathBuf};
use std::sync::{mpsc, Mutex};
use std::time::{Duration, Instant};

/// One piece: small enough to pass within a request's time on a slow line.
pub const PIECE: usize = 1024 * 1024;
/// How long the server lets a listing take before it says "not yet": the first one hashes the whole vault, and goes on
/// in the background.
const LIST_FOR: Duration = Duration::from_secs(5);

const B64: base64::engine::GeneralPurpose = base64::engine::general_purpose::STANDARD;

#[derive(Serialize, Deserialize)]
pub struct ListAnswer {
    /// `None`: still reading the vault, ask again later.
    pub files: Option<Copy<ContentHash>>,
}

/// `piece`: the server's bytes of `path` from `offset`.
#[derive(Serialize, Deserialize)]
pub struct PieceBody {
    pub path: String,
    pub holder: String,
    pub offset: u64,
}

#[derive(Serialize, Deserialize)]
pub struct PieceAnswer {
    /// The file's size; `None`: there is none.
    pub size: Option<u64>,
    #[serde(default)]
    pub bytes: String,
    /// The file is a program (a plugin's helper): a copy that may not be run is of no use.
    #[serde(default)]
    pub runs: bool,
}

/// `part`: bytes of `version` from `offset`, to be put in place later. Empty: how much of it is there already?
#[derive(Serialize, Deserialize)]
pub struct PartBody {
    pub path: String,
    pub holder: String,
    pub version: ContentHash,
    pub offset: u64,
    #[serde(default)]
    pub bytes: String,
}

#[derive(Serialize, Deserialize)]
pub struct PartAnswer {
    /// The bytes the server has of it now, which is where the next part starts.
    pub have: u64,
}

/// `put` (`version` in place of `was`) and `drop` (`version` absent: `was` deleted).
#[derive(Serialize, Deserialize)]
pub struct ChangeBody {
    pub path: String,
    pub holder: String,
    #[serde(default)]
    pub version: Option<ContentHash>,
    #[serde(default)]
    pub was: Option<ContentHash>,
    #[serde(default)]
    pub runs: bool,
}

#[derive(Serialize, Deserialize)]
pub struct ChangeAnswer {
    /// False: the file is not `was` any more, or someone is writing it; nothing was changed.
    pub done: bool,
}

// ---- the server's side ----

/// The vault at `root` listed, or `None` when that takes longer than a request may.
pub fn list(root: &Path) -> Result<Option<Copy<ContentHash>>> {
    static RUNNING: Mutex<Option<HashSet<PathBuf>>> = Mutex::new(None);
    fn running<T>(op: impl FnOnce(&mut HashSet<PathBuf>) -> T) -> T {
        op(RUNNING.lock().unwrap_or_else(|e| e.into_inner()).get_or_insert_with(HashSet::new))
    }
    // one that began before this request may lack what the asker just wrote: "not yet" rather than its answer
    if !running(|r| r.insert(root.to_path_buf())) {
        return Ok(None);
    }
    let (tell, told) = mpsc::channel();
    let of = root.to_path_buf();
    let spawned = std::thread::Builder::new().name("sync-list".into()).spawn(move || {
        let folder = Folder::of(&of);
        folder.sweep();
        let listed = folder.list();
        running(|r| r.remove(&of));
        let _ = tell.send(listed); // nobody waits any more: what was hashed is kept for the next listing
    });
    if let Err(e) = spawned {
        running(|r| r.remove(root));
        return Err(e.into());
    }
    match told.recv_timeout(LIST_FOR) {
        Ok(listed) => listed.map(Some).map_err(|e| Error::Other(anyhow::anyhow!(e))),
        Err(mpsc::RecvTimeoutError::Timeout) => Ok(None),
        Err(mpsc::RecvTimeoutError::Disconnected) => {
            running(|r| r.remove(root));
            Err(Error::Other(anyhow::anyhow!("the vault could not be listed")))
        }
    }
}

/// Refuses what is never synced, whatever a device asks.
fn check(path: &str) -> Result<()> {
    if travels(path) { Ok(()) } else { Err(Error::BadRequest(format!("{path} is not synced"))) }
}

pub fn piece(abs: &Path, path: &str, offset: u64) -> Result<PieceAnswer> {
    check(path)?;
    let mut file = match std::fs::File::open(abs) {
        Ok(f) => f,
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => return Ok(PieceAnswer { size: None, bytes: String::new(), runs: false }),
        Err(e) => return Err(e.into()),
    };
    let mut head = Vec::new();
    file.by_ref().take(256).read_to_end(&mut head)?;
    if crate::stays_here::by_content(&head) {
        return Err(Error::BadRequest(format!("{path} is not synced")));
    }
    Ok(PieceAnswer { size: Some(file.metadata()?.len()), bytes: B64.encode(read_piece(&mut file, offset)?), runs: incoming::runs(abs) })
}

fn read_piece(file: &mut std::fs::File, offset: u64) -> std::io::Result<Vec<u8>> {
    file.seek(SeekFrom::Start(offset))?;
    let mut out = Vec::new();
    file.take(PIECE as u64).read_to_end(&mut out)?;
    Ok(out)
}

pub fn part(root: &Path, q: &PartBody) -> Result<PartAnswer> {
    check(&q.path)?;
    let bytes = B64.decode(&q.bytes).map_err(|e| Error::BadRequest(format!("part: {e}")))?;
    let parcel = Folder::of(root).parcel(&q.version);
    locked(&parcel, || {
        let have = std::fs::metadata(&parcel).map_or(0, |m| m.len());
        // the first question makes the parcel: an empty file has no part to make it with
        if have != q.offset || (bytes.is_empty() && have > 0) {
            return Ok(PartAnswer { have });
        }
        cache::append(&parcel, &bytes)?;
        Ok(PartAnswer { have: have + bytes.len() as u64 })
    })
}

/// Puts the parcel of `q.version` in the place of `q.was`, or, without a version, moves `q.was` to the trash.
pub fn change(root: &Path, abs: &Path, leases: &Leases<ContentHash>, q: &ChangeBody) -> Result<ChangeAnswer> {
    check(&q.path)?;
    let folder = Folder::of(root);
    let parcel = q.version.as_ref().map(|v| folder.parcel(v));
    if let (Some(parcel), Some(version)) = (&parcel, &q.version) {
        if ContentHash::of_file(parcel)? != Some(*version) {
            // the file changed while it was read, or a part went wrong: sent again whole
            if parcel.is_file() {
                cache::remove_file(parcel)?;
            }
            return Ok(ChangeAnswer { done: false });
        }
        let mut head = Vec::new();
        std::fs::File::open(parcel)?.take(256).read_to_end(&mut head)?;
        if crate::stays_here::by_content(&head) {
            cache::remove_file(parcel)?;
            return Err(Error::BadRequest(format!("{} is not synced", q.path)));
        }
    }
    let answer = locked(abs, || {
        let now = ContentHash::of_file(abs)?;
        if now != q.was {
            return Ok(ChangeAnswer { done: false });
        }
        // the lease is asked for here, not by the write: that one would wait for another holder longer than a request may
        if leases.ask(&q.path, &q.holder, now, || now, HOLD, Instant::now()) != Answer::Granted {
            return Ok(ChangeAnswer { done: false });
        }
        // on an early way out the lease is handed back with the file as it was
        let held = Holding { leases, path: &q.path, holder: &q.holder, version: now };
        as_holder(&q.holder, || match &parcel {
            Some(p) => crate::vault_write::write_with(abs, |f| {
                std::io::copy(&mut std::fs::File::open(p)?, f)?;
                Ok(())
            }),
            None => crate::files::to_vault_trash(root, &q.path).map(drop),
        })?;
        held.kept();
        if q.runs && !incoming::runs(abs) {
            incoming::make_run(abs);
        }
        Ok(ChangeAnswer { done: true })
    })?;
    match &parcel {
        Some(p) if answer.done => cache::remove_file(p)?,
        None if answer.done => crate::vault_write::remove_emptied(root, &q.path),
        _ => {}
    }
    Ok(answer)
}

// ---- the device's side ----

/// The server's copy, over the link the vault's leases already use (its address, its sign-in).
pub struct Server<'a> {
    pub link: &'a Remote,
    /// This device's folder: where a file being sent is read, and one being brought is gathered.
    pub root: &'a Path,
}

impl Server<'_> {
    fn ask<T: serde::de::DeserializeOwned>(&self, what: &str, body: impl Serialize + Send + 'static) -> Outcome<T> {
        let text = self.link.post(what, body).map_err(|e| e.why)?;
        serde_json::from_str(&text).map_err(|e| format!("{what}: {e}"))
    }

    fn change(&self, path: &str, version: Option<&ContentHash>, was: Option<&ContentHash>) -> Outcome<Did> {
        let what = if version.is_some() { "put" } else { "drop" };
        let body = ChangeBody { path: path.into(), holder: self.link.holder.clone(), version: version.copied(), was: was.copied(), runs: version.is_some() && incoming::runs(&self.root.join(path)) };
        let a: ChangeAnswer = self.ask(what, body)?;
        Ok(if a.done { Did::Done } else { Did::Changed })
    }
}

impl Far<ContentHash> for Server<'_> {
    type Parcel = PathBuf;

    fn list(&self) -> Outcome<Copy<ContentHash>> {
        let body = crate::mirror_guard::FileBody { path: String::new(), holder: self.link.holder.clone() };
        self.ask::<ListAnswer>("list", body)?.files.ok_or_else(|| "the server is still reading the vault".into())
    }

    fn fetch(&self, path: &str, version: &ContentHash) -> Outcome<Option<PathBuf>> {
        let parcel = Folder::of(self.root).parcel(version);
        let failed = |e: Error| e.to_string();
        // begun by a round that was cut off: it goes on from there
        let mut have = std::fs::metadata(&parcel).map_or(0, |m| m.len());
        loop {
            let a: PieceAnswer = self.ask("piece", PieceBody { path: path.into(), holder: self.link.holder.clone(), offset: have })?;
            let Some(size) = a.size else { return Ok(None) };
            let bytes = B64.decode(&a.bytes).map_err(|e| format!("{path}: {e}"))?;
            if !bytes.is_empty() || have == 0 {
                cache::append(&parcel, &bytes).map_err(failed)?;
                have += bytes.len() as u64;
            }
            if have >= size || bytes.is_empty() {
                if a.runs {
                    incoming::make_run(&parcel); // `place` copies the mark with the bytes
                }
                break;
            }
        }
        if ContentHash::of_file(&parcel).map_err(failed)?.as_ref() == Some(version) {
            return Ok(Some(parcel));
        }
        // the server's file changed meanwhile: these bytes are of two versions
        cache::remove_file(&parcel).map_err(failed)?;
        Ok(None)
    }

    fn send(&self, path: &str, version: &ContentHash, was: Option<&ContentHash>) -> Outcome<Did> {
        let mut file = match std::fs::File::open(self.root.join(path)) {
            Ok(f) => f,
            Err(e) if e.kind() == std::io::ErrorKind::NotFound => return Ok(Did::Changed),
            Err(e) => return Err(e.to_string()),
        };
        let part = |offset: u64, bytes: &[u8]| -> Outcome<u64> {
            let body = PartBody { path: path.into(), holder: self.link.holder.clone(), version: *version, offset, bytes: B64.encode(bytes) };
            Ok(self.ask::<PartAnswer>("part", body)?.have)
        };
        let mut have = part(0, &[])?;
        loop {
            let bytes = read_piece(&mut file, have).map_err(|e| e.to_string())?;
            if bytes.is_empty() {
                break;
            }
            let now = part(have, &bytes)?;
            if now <= have {
                return Err(format!("{path}: the server did not keep a part of it"));
            }
            have = now;
        }
        self.change(path, Some(version), was)
    }

    fn delete(&self, path: &str, was: &ContentHash) -> Outcome<Did> {
        self.change(path, None, Some(was))
    }
}
