//! Atlas's own sync over the network: the server's copy as a round sees it ([`Server`], the [`Far`] of sync_round.rs)
//! and what the server does when asked (the `/api/sync/v1/{list,piece,part,put,drop}` handlers in server.rs).
//! A change an older device or server could not follow is a `v2` beside it: the two sides are updated apart.
//!
//! A file travels in pieces, so its size does not matter: neither side holds it whole in memory, and one cut off goes
//! on where it stopped. It is put in its place only when every byte is there and hashes to the version announced, and
//! only on top of the version the sender saw. Changes go through the vault's leases, so a save on the server and a round
//! never write one file at once.
use crate::lease::{Answer, Leases};
use crate::mirror_guard::{as_holder, Holding, Remote, HOLD};
use crate::sync_disk::{travels, Folder, STATE};
use crate::sync_listing::{digest, since, Changes};
use crate::sync_plan::Copy;
use crate::sync_round::{Did, Far, Fault, Listing, Outcome, Tried};
use crate::vault_write::{cache, incoming, locked, ContentHash};
use crate::{Error, Result};
use base64::Engine;
use serde::{Deserialize, Serialize};
use std::collections::{HashMap, HashSet, VecDeque};
use std::io::{Read, Seek, SeekFrom};
use std::path::{Path, PathBuf};
use std::sync::{mpsc, Mutex};
use std::time::{Duration, Instant};

/// One piece: small enough for a slow line, and, as base64, for the 1 MB many proxies let through. A file no longer than
/// one goes in a single request.
pub const PIECE: usize = 512 * 1024;
/// How long one request of a round may take: a piece passes at 100 kbit/s.
const PATIENCE: Duration = Duration::from_secs(60);
/// How many of a vault's listings the server remembers, for devices that saw an older one.
const REMEMBERED: usize = 4;
/// How long the server lets a listing take before it says "not yet": the first one hashes the whole vault, and goes on
/// in the background.
const LIST_FOR: Duration = Duration::from_secs(5);

const B64: base64::engine::GeneralPurpose = base64::engine::general_purpose::STANDARD;

#[derive(Serialize, Deserialize)]
pub struct ListBody {
    pub holder: String,
    /// The digest of the listing the device has.
    #[serde(default)]
    pub known: Option<String>,
}

/// `list`: what the server's copy holds (sync_listing.rs).
#[derive(Serialize, Deserialize)]
#[serde(tag = "state", rename_all = "lowercase")]
pub enum ListAnswer {
    /// Still reading the vault: ask again later.
    Reading,
    /// As the device knows it.
    Same,
    /// What is different from the listing the device knows; with it, the listing `digest` names.
    Changes { digest: String, files: Copy<ContentHash>, gone: Vec<String>, left: Vec<String>, runs: Vec<String> },
    All { digest: String, vault: String, files: Copy<ContentHash>, left: Vec<String>, runs: Vec<String> },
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

/// `put` (`version` in place of `was`; its content sent before in parts, or all of it in `bytes`) and `drop` (`version` absent: `was` deleted).
#[derive(Serialize, Deserialize)]
pub struct ChangeBody {
    pub path: String,
    pub holder: String,
    #[serde(default)]
    pub version: Option<ContentHash>,
    #[serde(default)]
    pub was: Option<ContentHash>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub bytes: Option<String>,
    #[serde(default)]
    pub runs: bool,
}

#[derive(Serialize, Deserialize)]
pub struct ChangeAnswer {
    /// False: the file is not `was` any more, or someone is writing it; nothing was changed.
    pub done: bool,
}

// ---- the server's side ----

/// A vault's last listings, the newest last, each with its digest.
type Remembered = VecDeque<(String, Listing<ContentHash>)>;

/// The vault at `root` for a device that has the listing `known`.
pub fn list(root: &Path, known: Option<&str>) -> Result<ListAnswer> {
    static LISTED: Mutex<Option<HashMap<PathBuf, Remembered>>> = Mutex::new(None);
    let Some(now) = listed(root)? else { return Ok(ListAnswer::Reading) };
    let name = digest(&now);
    let mut all = LISTED.lock().unwrap_or_else(|e| e.into_inner());
    let kept = all.get_or_insert_with(HashMap::new).entry(root.to_path_buf()).or_default();
    let changes = known.and_then(|k| kept.iter().find(|(d, _)| d == k)).and_then(|(_, old)| since(old, &now));
    kept.retain(|(d, _)| *d != name); // the newest last
    kept.push_back((name.clone(), now.clone()));
    if kept.len() > REMEMBERED {
        kept.pop_front();
    }
    drop(all);
    Ok(match changes {
        _ if known == Some(name.as_str()) => ListAnswer::Same,
        Some(Changes { files, gone, left, runs }) => ListAnswer::Changes { digest: name, files, gone, left, runs },
        None => ListAnswer::All { digest: name, vault: now.vault, files: now.files, left: now.left, runs: now.runs },
    })
}

/// The vault at `root` listed, or `None` when that takes longer than a request may.
fn listed(root: &Path) -> Result<Option<Listing<ContentHash>>> {
    static RUNNING: Mutex<Option<HashSet<PathBuf>>> = Mutex::new(None);
    fn running<T>(op: impl FnOnce(&mut HashSet<PathBuf>) -> T) -> T {
        op(RUNNING.lock().unwrap_or_else(|e| e.into_inner()).get_or_insert_with(HashSet::new))
    }
    // one that began before this request (another device's) may lack what the asker just wrote: waited for, then begun
    // again, rather than its answer given
    let asked = Instant::now();
    while !running(|r| r.insert(root.to_path_buf())) {
        if asked.elapsed() >= LIST_FOR {
            return Ok(None);
        }
        std::thread::sleep(Duration::from_millis(50));
    }
    let (tell, told) = mpsc::channel();
    let of = root.to_path_buf();
    let spawned = std::thread::Builder::new().name("sync-list".into()).spawn(move || {
        let folder = Folder::of(&of);
        let listed = folder.listing();
        folder.sweep();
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

/// Where what `holder` sends is gathered: two devices may send the same file at the same moment.
fn sent(folder: &Folder, holder: &str, path: &str, version: &ContentHash) -> PathBuf {
    folder.parcel(&format!("{holder}\n{path}"), version)
}

pub fn part(root: &Path, q: &PartBody) -> Result<PartAnswer> {
    check(&q.path)?;
    let bytes = B64.decode(&q.bytes).map_err(|e| Error::BadRequest(format!("part: {e}")))?;
    let parcel = sent(&Folder::of(root), &q.holder, &q.path, &q.version);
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
    if q.runs && q.version.is_some() && q.version == q.was && q.bytes.is_none() {
        // the same content, now a program: only the mark
        return locked(abs, || {
            let done = ContentHash::of_file(abs)? == q.version;
            if done && !incoming::runs(abs) {
                incoming::make_run(abs);
            }
            Ok(ChangeAnswer { done })
        });
    }
    if let (Some(bytes), Some(version)) = (&q.bytes, &q.version) {
        // the whole file in one request, over whatever an earlier one cut off left of it
        let bytes = B64.decode(bytes).map_err(|e| Error::BadRequest(format!("{}: {e}", q.path)))?;
        cache::write(&sent(&folder, &q.holder, &q.path, version), &bytes)?;
    }
    let parcel = q.version.as_ref().map(|v| sent(&folder, &q.holder, &q.path, v));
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
        if now == q.version {
            return Ok(ChangeAnswer { done: true }); // asked twice: the first answer was lost on the way
        }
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
    fn ask<T: serde::de::DeserializeOwned>(&self, what: &str, body: impl Serialize + Send + 'static) -> Tried<T> {
        let text = self.link.post_for(&format!("sync/v1/{what}"), body, PATIENCE).map_err(|e| match e.status {
            // busy, out of room, or answered by what stands in front of it: no one file's trouble
            Some(408 | 429 | 502..=504 | 507) | None => Fault::Stop(e.why),
            Some(_) => Fault::File(e.why),
        })?;
        // an answer that is not Atlas's (a portal's page): the same for every file
        serde_json::from_str(&text).map_err(|e| Fault::Stop(format!("{what}: {e}")))
    }

    /// The listing this device was last given, kept in a file: a round after a restart asks for the changes too.
    fn known(&self) -> Option<Listing<ContentHash>> {
        let (vault, files, left, runs) = serde_json::from_slice(&std::fs::read(self.known_file()).ok()?).ok()?;
        Some(Listing { vault, files, left, runs })
    }
    fn known_file(&self) -> PathBuf {
        self.root.join(STATE).join("there.json")
    }

    fn change(&self, path: &str, version: Option<&ContentHash>, was: Option<&ContentHash>, bytes: Option<String>) -> Tried<Did> {
        let what = if version.is_some() { "put" } else { "drop" };
        let body = ChangeBody { path: path.into(), holder: self.link.holder.clone(), version: version.copied(), was: was.copied(), bytes, runs: version.is_some() && incoming::runs(&self.root.join(path)) };
        let a: ChangeAnswer = self.ask(what, body)?;
        Ok(if a.done { Did::Done } else { Did::Changed })
    }
}

/// `ask` for each of `files`, all at the same time; the answers in the files' order.
fn at_once<T: Sync, A: Send>(files: &[T], ask: impl Fn(&T) -> Tried<A> + Sync) -> Vec<Tried<A>> {
    let ask = &ask;
    std::thread::scope(|s| {
        let asked: Vec<_> = files.iter().map(|f| s.spawn(move || ask(f))).collect();
        asked.into_iter().map(|a| a.join().unwrap_or_else(|_| Err(Fault::File("the request broke off".into())))).collect()
    })
}

impl Far<ContentHash> for Server<'_> {
    type Parcel = PathBuf;

    fn list(&self) -> Outcome<Listing<ContentHash>> {
        let ask = |known: Option<String>| -> Outcome<ListAnswer> {
            let text = self.link.post_for("sync/v1/list", ListBody { holder: self.link.holder.clone(), known }, PATIENCE).map_err(|e| match e.status {
                Some(404 | 405) => "the server runs an older Atlas, which has no sync of its own: update it".to_string(),
                _ => e.why,
            })?;
            serde_json::from_str(&text).map_err(|e| format!("the server's listing cannot be read ({e}): both sides need the same version of Atlas"))
        };
        let whole = |answer: ListAnswer| match answer {
            ListAnswer::All { vault, files, left, runs, .. } => Ok(Listing { vault, files, left, runs }),
            ListAnswer::Reading => Err("the server is still reading the vault".to_string()),
            _ => Err("the server's listing makes no sense".to_string()),
        };
        let known = self.known();
        let now = match (ask(known.as_ref().map(digest))?, known) {
            (ListAnswer::Same, Some(known)) => return Ok(known),
            (ListAnswer::Changes { digest: name, files, gone, left, runs }, Some(known)) => {
                let now = Changes { files, gone, left, runs }.onto(known);
                // what was kept here did not fit the changes: the whole listing
                if digest(&now) == name { now } else { whole(ask(None)?)? }
            }
            (answer, _) => whole(answer)?,
        };
        // lost, it costs a whole listing the next time
        let kept = serde_json::to_vec(&(&now.vault, &now.files, &now.left, &now.runs)).map_err(|e| Error::Other(e.into())).and_then(|b| cache::write(&self.known_file(), &b));
        if let Err(e) = kept {
            eprintln!("atlas: sync: the server's listing is not kept: {e}");
        }
        Ok(now)
    }

    fn fetch(&self, path: &str, version: &ContentHash) -> Tried<Option<PathBuf>> {
        let parcel = Folder::of(self.root).parcel(path, version);
        let failed = crate::sync_disk::fault;
        // begun by a round that was cut off: it goes on from there
        let mut have = std::fs::metadata(&parcel).map_or(0, |m| m.len());
        let mut whole = None;
        loop {
            let a: PieceAnswer = self.ask("piece", PieceBody { path: path.into(), holder: self.link.holder.clone(), offset: have })?;
            let Some(size) = a.size else { return Ok(None) };
            if *whole.get_or_insert(size) != size {
                break; // it is being written there: another version by now
            }
            let bytes = B64.decode(&a.bytes).map_err(|e| Fault::File(format!("{path}: {e}")))?;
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

    fn send(&self, path: &str, version: &ContentHash, was: Option<&ContentHash>) -> Tried<Did> {
        let own = |e: std::io::Error| Fault::File(e.to_string());
        let mut file = match std::fs::File::open(self.root.join(path)) {
            Ok(f) => f,
            Err(e) if e.kind() == std::io::ErrorKind::NotFound => return Ok(Did::Changed),
            Err(e) => return Err(own(e)),
        };
        if file.metadata().map_err(own)?.len() <= PIECE as u64 {
            let bytes = read_piece(&mut file, 0).map_err(own)?;
            return self.change(path, Some(version), was, Some(B64.encode(bytes)));
        }
        let part = |offset: u64, bytes: &[u8]| -> Tried<u64> {
            let body = PartBody { path: path.into(), holder: self.link.holder.clone(), version: *version, offset, bytes: B64.encode(bytes) };
            Ok(self.ask::<PartAnswer>("part", body)?.have)
        };
        let mut have = part(0, &[])?;
        loop {
            let bytes = read_piece(&mut file, have).map_err(own)?;
            if bytes.is_empty() {
                break;
            }
            let now = part(have, &bytes)?;
            if now <= have {
                return Err(Fault::File("the server did not keep a part of it".into()));
            }
            have = now;
        }
        self.change(path, Some(version), was, None)
    }

    fn fetch_all(&self, files: &[(&str, &ContentHash)]) -> Vec<Tried<Option<PathBuf>>> {
        at_once(files, |(p, v)| self.fetch(p, v))
    }

    fn send_all(&self, files: &[(&str, &ContentHash, Option<&ContentHash>)]) -> Vec<Tried<Did>> {
        at_once(files, |(p, v, was)| self.send(p, v, *was))
    }

    fn mark(&self, path: &str, version: &ContentHash) -> Tried<Did> {
        self.change(path, Some(version), Some(version), None)
    }

    fn delete(&self, path: &str, was: &ContentHash) -> Tried<Did> {
        self.change(path, None, Some(was), None)
    }
}

#[cfg(test)]
#[allow(clippy::disallowed_methods)]
mod tests {
    use super::*;

    #[test]
    fn a_device_that_knows_the_listing_is_told_only_what_changed() {
        let d = tempfile::tempdir().unwrap();
        let write = |rel: &str, text: &str| std::fs::write(d.path().join(rel), text).unwrap();
        write("a.md", "1");
        write("b.md", "2");
        let ListAnswer::All { digest: first, files, .. } = list(d.path(), None).unwrap() else { panic!("the first is whole") };
        assert_eq!(files.len(), 2);
        assert!(matches!(list(d.path(), Some(&first)).unwrap(), ListAnswer::Same));
        write("b.md", "2 more");
        std::fs::remove_file(d.path().join("a.md")).unwrap();
        let ListAnswer::Changes { files, gone, .. } = list(d.path(), Some(&first)).unwrap() else { panic!("only the changes") };
        assert_eq!((files.into_keys().collect::<Vec<_>>(), gone), (vec!["b.md".to_string()], vec!["a.md".to_string()]));
        assert!(matches!(list(d.path(), Some("unknown")).unwrap(), ListAnswer::All { .. }), "a listing long gone: whole again");
    }
}
