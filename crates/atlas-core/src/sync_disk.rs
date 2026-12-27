//! A vault's folder as Atlas's own sync sees it: what is in it ([`Folder::list`]; both the device and the server list
//! theirs with it) and the changes a round makes to it ([`Near`], sync_round.rs).
//!
//! The folder is read as it is, whoever changed it: a file edited in another program or while offline is found by its
//! time and size, and hashed only then. What cannot be read is left alone, never taken for deleted.
use crate::sync_plan::Copy;
use crate::sync_round::{Did, Near, Outcome};
use crate::vault_write::{cache, incoming, locked, ContentHash};
use std::cell::RefCell;
use std::collections::{BTreeSet, HashMap};
use std::io::Read;
use std::path::{Path, PathBuf};
use std::time::{Duration, SystemTime, UNIX_EPOCH};

/// The sync's own state, per device.
pub(crate) const STATE: &str = ".atlas/cache/sync";
/// Each device's own, or another program's bookkeeping. A repository's `.git` is one thing in many files, so half of a
/// round would break it; it travels by its own push and pull.
const OWN: &[&str] = &[".atlas/cache", ".atlas/remote", ".atlas/trash", ".stfolder", ".stversions", ".stignore"];
/// A file changed this lately may change again within its clock's tick: hashed again at the next look.
const FRESH: Duration = Duration::from_secs(2);

/// Whether `rel` is synced at all, by its name.
pub fn travels(rel: &str) -> bool {
    let under = |dir: &str| rel == dir || rel.strip_prefix(dir).is_some_and(|r| r.starts_with('/'));
    !OWN.iter().any(|d| under(d))
        && !rel.split('/').any(|p| p == ".git")
        && !rel.contains(['\n', '\t'])
        && !crate::files::is_write_tmp(rel)
        && crate::sync_merge::original_of(rel).is_none() // a version set aside here is picked or merged here
        && !crate::stays_here::by_name(rel)
}

/// A file as it was when last hashed.
#[derive(Clone, PartialEq)]
struct Seen {
    modified: u128,
    size: u64,
    hash: ContentHash,
}

pub struct Folder {
    root: PathBuf,
    seen: RefCell<HashMap<String, Seen>>,
    /// Files and folders there but not to be judged: unreadable, or a private key under an ordinary name.
    untouched: RefCell<BTreeSet<String>>,
    /// Files whose version here was set aside in this round: their merge still needs the older base.
    aside: RefCell<BTreeSet<String>>,
}

impl Folder {
    pub fn of(root: &Path) -> Self {
        let seen = std::fs::read_to_string(root.join(STATE).join("seen")).unwrap_or_default();
        Self { root: root.to_path_buf(), seen: RefCell::new(seen.lines().filter_map(seen_line).collect()), untouched: RefCell::default(), aside: RefCell::default() }
    }

    /// Whether a round may touch `rel`: it travels, and the last listing could judge it.
    pub fn may_touch(&self, rel: &str) -> bool {
        travels(rel) && !self.untouched.borrow().iter().any(|u| rel == u || rel.strip_prefix(u.as_str()).is_some_and(|r| r.starts_with('/')))
    }

    /// Every file that travels, with its version.
    pub fn list(&self) -> Outcome<Copy<ContentHash>> {
        // a vault whose folder is gone (a disk not mounted) is an error, not an empty vault
        std::fs::read_dir(&self.root).map_err(|e| format!("{}: {e}", self.root.display()))?;
        self.untouched.borrow_mut().clear();
        let (mut out, mut now) = (Copy::new(), HashMap::new());
        self.walk("", &mut out, &mut now);
        if *self.seen.borrow() != now {
            let text: String = now.iter().map(|(p, s)| format!("{}\t{}\t{}\t{p}\n", s.hash.to_hex(), s.modified, s.size)).collect();
            // lost, it only costs the next listing more hashing
            if let Err(e) = cache::write(&self.root.join(STATE).join("seen"), text.as_bytes()) {
                eprintln!("atlas: sync: what was seen is not kept: {e}");
            }
            *self.seen.borrow_mut() = now;
        }
        Ok(out)
    }

    fn walk(&self, dir: &str, out: &mut Copy<ContentHash>, now: &mut HashMap<String, Seen>) {
        let entries = match std::fs::read_dir(self.root.join(dir)) {
            Ok(e) => e,
            Err(e) => return self.leave(dir, &e),
        };
        for entry in entries {
            let entry = match entry {
                Ok(e) => e,
                Err(e) => return self.leave(dir, &e),
            };
            let Ok(name) = entry.file_name().into_string() else { continue }; // never synced, so never missing either
            let rel = if dir.is_empty() { name } else { format!("{dir}/{name}") };
            if !travels(&rel) {
                continue;
            }
            match entry.file_type() {
                Ok(t) if t.is_dir() => self.walk(&rel, out, now),
                Ok(t) if t.is_file() => match self.version(&rel) {
                    Ok(Some(s)) => {
                        out.insert(rel.clone(), s.hash);
                        now.insert(rel, s);
                    }
                    Ok(None) => drop(self.untouched.borrow_mut().insert(rel)),
                    Err(e) if e.kind() == std::io::ErrorKind::NotFound => {} // deleted while this went by
                    Err(e) => self.leave(&rel, &e),
                },
                // a link points where another device may have nothing
                Ok(_) => drop(self.untouched.borrow_mut().insert(rel)),
                Err(e) => self.leave(&rel, &e),
            }
        }
    }

    fn leave(&self, rel: &str, why: &std::io::Error) {
        eprintln!("atlas: sync: {rel} could not be read ({why}): left as it is on both sides");
        self.untouched.borrow_mut().insert(rel.to_string());
    }

    /// The version of a file, from the last look when its time and size are the same; `None`: a private key.
    fn version(&self, rel: &str) -> std::io::Result<Option<Seen>> {
        let abs = self.root.join(rel);
        let stamp = || std::fs::metadata(&abs).and_then(|m| Ok((nanos(m.modified()?), m.len())));
        let (modified, size) = stamp()?;
        let settled = nanos(SystemTime::now()).saturating_sub(modified) >= FRESH.as_nanos();
        if let Some(s) = self.seen.borrow().get(rel).filter(|s| settled && s.modified == modified && s.size == size) {
            return Ok(Some(s.clone()));
        }
        let mut file = std::fs::File::open(&abs)?;
        let mut head = Vec::new();
        file.by_ref().take(256).read_to_end(&mut head)?;
        if crate::stays_here::by_content(&head) {
            return Ok(None);
        }
        let hash = ContentHash::of_reader(head.as_slice().chain(file))?;
        // hashed while it was fresh: kept with a time no file has, so the next look hashes it again
        Ok(Some(Seen { modified: if settled { modified } else { 0 }, size, hash }))
    }

    /// Whether `rel` is still `was`, read from the disk now.
    pub fn is(&self, rel: &str, was: Option<&ContentHash>) -> Outcome<bool> {
        match std::fs::File::open(self.root.join(rel)) {
            Ok(f) => Ok(Some(ContentHash::of_reader(f).map_err(|e| e.to_string())?).as_ref() == was),
            Err(e) if e.kind() == std::io::ErrorKind::NotFound => Ok(was.is_none()),
            Err(e) => Err(e.to_string()),
        }
    }

    /// `op`, only if `rel` is still `was`, no save of Atlas's landing in between.
    fn if_still(&self, rel: &str, was: Option<&ContentHash>, op: impl FnOnce(&Path) -> crate::Result<()>) -> Outcome<Did> {
        let abs = self.root.join(rel);
        locked(&abs, || {
            Ok(match self.is(rel, was) {
                Ok(true) => op(&abs).map(|()| Did::Done).map_err(|e| e.to_string()),
                Ok(false) => Ok(Did::Changed),
                Err(e) => Err(e),
            })
        })
        .map_err(|e| e.to_string())?
    }

    /// What both copies last had, as noted by the rounds before.
    pub fn synced(&self) -> Copy<ContentHash> {
        let mut out = Copy::new();
        // a line per file done, the last one counting; a line cut short by a crash names no version and is skipped
        for l in std::fs::read_to_string(self.root.join(STATE).join("synced")).unwrap_or_default().lines() {
            match l.split_once('\t') {
                Some(("-", p)) => drop(out.remove(p)),
                Some((h, p)) => drop(ContentHash::from_hex(h).map(|h| out.insert(p.to_string(), h))),
                None => {}
            }
        }
        out
    }

    /// Writes the notes down as one line per file again. Between rounds only.
    pub fn tidy(&self, synced: &Copy<ContentHash>) -> Outcome<()> {
        let text: String = synced.iter().map(|(p, h)| format!("{}\t{p}\n", h.to_hex())).collect();
        cache::write(&self.root.join(STATE).join("synced"), text.as_bytes()).map_err(|e| e.to_string())
    }

    /// Parcels nobody came back for: a file changed or deleted before it was whole.
    pub fn sweep(&self) {
        const KEPT: Duration = Duration::from_secs(7 * 24 * 3600);
        for e in std::fs::read_dir(self.root.join(STATE).join("parcels")).into_iter().flatten().flatten() {
            let old = e.metadata().and_then(|m| m.modified()).ok().and_then(|t| t.elapsed().ok()).is_some_and(|t| t > KEPT);
            if old {
                if let Err(e) = cache::remove_file(&e.path()) {
                    eprintln!("atlas: sync: an old parcel stays: {e}");
                }
            }
        }
    }

    /// Where a file being brought is kept until it is whole.
    pub fn parcel(&self, version: &ContentHash) -> PathBuf {
        self.root.join(STATE).join("parcels").join(version.to_hex())
    }

    /// The name this copy's version is set aside under: Syncthing's form, which the Sync conflicts view lists.
    fn aside_name(rel: &str, device: &str) -> String {
        let (dir, name) = rel.rsplit_once('/').map_or((None, rel), |(d, n)| (Some(d), n));
        let (stem, ext) = match name.rfind('.') {
            Some(at) if at > 0 => name.split_at(at),
            _ => (name, ""),
        };
        let device: String = device.chars().filter(char::is_ascii_alphanumeric).take(7).collect::<String>().to_uppercase();
        let device = if device.is_empty() { "HERE".into() } else { device };
        let aside = format!("{stem}.sync-conflict-{}-{device}{ext}", chrono::Local::now().format("%Y%m%d-%H%M%S"));
        dir.map_or(aside.clone(), |d| format!("{d}/{aside}"))
    }
}

/// A folder on this device, named as its versions set aside are.
pub struct Here {
    pub folder: Folder,
    pub device: String,
}

impl Near<ContentHash> for Here {
    type Parcel = PathBuf;

    fn list(&self) -> Outcome<Copy<ContentHash>> {
        self.folder.aside.borrow_mut().clear();
        self.folder.list()
    }

    fn place(&self, path: &str, parcel: PathBuf, was: Option<&ContentHash>) -> Outcome<Did> {
        let did = self.folder.if_still(path, was, |abs| incoming::copy(&parcel, abs));
        if let Err(e) = cache::remove_file(&parcel) {
            eprintln!("atlas: sync: {} is left behind: {e}", parcel.display());
        }
        did
    }

    fn set_aside(&self, path: &str, was: &ContentHash) -> Outcome<Did> {
        let aside = self.folder.root.join(Folder::aside_name(path, &self.device));
        let did = self.folder.if_still(path, Some(was), |abs| incoming::copy(abs, &aside))?;
        if did == Did::Done {
            self.folder.aside.borrow_mut().insert(path.to_string());
        }
        Ok(did)
    }

    fn delete(&self, path: &str, was: &ContentHash) -> Outcome<Did> {
        let root = &self.folder.root;
        let did = self.folder.if_still(path, Some(was), |abs| incoming::rename(abs, &root.join(crate::files::trash_slot(root, path)?)))?;
        if did == Did::Done {
            crate::vault_write::remove_emptied(root, path);
        }
        Ok(did)
    }

    fn note(&self, path: &str, version: Option<&ContentHash>) -> Outcome<()> {
        let line = format!("{}\t{path}\n", version.map_or("-".into(), ContentHash::to_hex));
        cache::append(&self.folder.root.join(STATE).join("synced"), line.as_bytes()).map_err(|e| e.to_string())?;
        if self.folder.aside.borrow().contains(path) {
            return Ok(()); // the version set aside is merged against the older base first
        }
        let (now, base) = (self.folder.root.join(path), crate::mirror_guard::base_path(&self.folder.root, path));
        let small = std::fs::metadata(&now).is_ok_and(|m| m.len() <= crate::mirror_guard::BASE_MAX);
        match (version, small) {
            (Some(_), true) => cache::copy(&now, &base),
            _ if base.is_file() => cache::remove_file(&base),
            _ => Ok(()),
        }
        .map_err(|e| e.to_string())
    }
}

fn nanos(t: SystemTime) -> u128 {
    t.duration_since(UNIX_EPOCH).unwrap_or_default().as_nanos()
}

fn seen_line(l: &str) -> Option<(String, Seen)> {
    let mut f = l.splitn(4, '\t');
    let (hash, modified, size) = (ContentHash::from_hex(f.next()?)?, f.next()?.parse().ok()?, f.next()?.parse().ok()?);
    Some((f.next()?.to_string(), Seen { modified, size, hash }))
}

#[cfg(test)]
#[allow(clippy::disallowed_methods)]
mod tests {
    use super::*;
    use crate::sync_round::{round, Far, Report, Said};

    /// Another folder as the server.
    struct Other(Folder, PathBuf);
    impl Far<ContentHash> for Other {
        type Parcel = PathBuf;
        fn list(&self) -> Outcome<Copy<ContentHash>> {
            self.0.list()
        }
        fn fetch(&self, path: &str, v: &ContentHash) -> Outcome<Option<PathBuf>> {
            let parcel = Folder::of(&self.1).parcel(v);
            cache::copy(&self.0.root.join(path), &parcel).map_err(|e| e.to_string())?;
            Ok(Some(parcel))
        }
        fn send(&self, path: &str, _: &ContentHash, was: Option<&ContentHash>) -> Outcome<Did> {
            self.0.if_still(path, was, |abs| incoming::copy(&self.1.join(path), abs))
        }
        fn delete(&self, path: &str, was: &ContentHash) -> Outcome<Did> {
            self.0.if_still(path, Some(was), incoming::remove_file)
        }
    }

    fn write(root: &Path, rel: &str, text: &str) {
        std::fs::create_dir_all(root.join(rel).parent().unwrap()).unwrap();
        std::fs::write(root.join(rel), text).unwrap();
    }
    fn read(root: &Path, rel: &str) -> Option<String> {
        std::fs::read_to_string(root.join(rel)).ok()
    }
    /// A round as the app runs one: everything read from the disk again.
    fn sync(here: &Path, there: &Path) -> Report {
        let near = Here { folder: Folder::of(here), device: "my-laptop-1".into() };
        let mut synced = near.folder.synced();
        let r = round(&near, &Other(Folder::of(there), here.into()), &mut synced, Said::Nothing, |p| near.folder.may_touch(p)).unwrap();
        near.folder.tidy(&synced).unwrap();
        assert_eq!(near.folder.synced(), synced);
        assert!(r.failed.is_empty(), "{r:?}");
        r
    }

    #[test]
    fn a_vault_fills_an_empty_copy_and_follows_outside_changes_both_ways() {
        let (a, b, server) = (tempfile::tempdir().unwrap(), tempfile::tempdir().unwrap(), tempfile::tempdir().unwrap());
        let (a, b, s) = (a.path(), b.path(), server.path());
        write(a, "notes/day.md", "one\n");
        write(a, "code/.env", "TOKEN=1\n");
        write(a, "code/.git/HEAD", "ref\n");
        write(a, "code/key", "-----BEGIN OPENSSH PRIVATE KEY-----\nAAAA\n"); // scan:allow (a made-up key)
        write(a, ".atlas/config.toml", "x = 1\n");
        assert_eq!(sync(a, s).sent, 2);
        assert_eq!(sync(b, s).brought, 2);
        assert_eq!((read(b, "notes/day.md").as_deref(), read(b, ".atlas/config.toml").as_deref()), (Some("one\n"), Some("x = 1\n")));
        assert!(["code/.env", "code/.git/HEAD", "code/key"].iter().all(|p| read(s, p).is_none() && read(b, p).is_none()));
        assert_eq!(sync(a, s), Report::default(), "nothing changed: nothing done");
        // another program renames the note and changes it
        std::fs::remove_file(b.join("notes/day.md")).unwrap();
        write(b, "notes/monday.md", "one\ntwo\n");
        let r = sync(b, s);
        assert_eq!((r.sent, r.deleted), (1, 1));
        let r = sync(a, s);
        assert_eq!((r.brought, r.deleted), (1, 1));
        assert_eq!((read(a, "notes/day.md"), read(a, "notes/monday.md").as_deref()), (None, Some("one\ntwo\n")));
        assert_eq!(std::fs::read_dir(a.join(".atlas/trash")).unwrap().count(), 1, "deleted into the trash");
        // a folder deleted on one device goes on the other, and what else is in its parent stays
        write(b, "notes/old/deep/x.md", "x\n");
        sync(b, s);
        sync(a, s);
        std::fs::remove_dir_all(b.join("notes/old")).unwrap();
        sync(b, s);
        sync(a, s);
        assert!(!a.join("notes/old").exists() && a.join("notes/monday.md").exists());
    }

    #[test]
    fn a_clash_keeps_both_and_the_base_they_part_from() {
        let (a, b, server) = (tempfile::tempdir().unwrap(), tempfile::tempdir().unwrap(), tempfile::tempdir().unwrap());
        let (a, b, s) = (a.path(), b.path(), server.path());
        write(a, "log.md", "one\n");
        sync(a, s);
        sync(b, s);
        write(a, "log.md", "one, on a\n");
        write(b, "log.md", "one, on b!\n");
        sync(a, s);
        assert_eq!(sync(b, s).clashes, ["log.md"]);
        assert_eq!(read(b, "log.md").as_deref(), Some("one, on a\n"));
        let aside: Vec<String> = std::fs::read_dir(b).unwrap().filter_map(|e| e.unwrap().file_name().into_string().ok()).filter(|n| n.contains("sync-conflict")).collect();
        assert_eq!(aside.len(), 1);
        assert_eq!(read(b, &aside[0]).as_deref(), Some("one, on b!\n"));
        assert_eq!(crate::sync_merge::original_of(&aside[0]).as_deref(), Some("log.md"));
        assert_eq!(std::fs::read_to_string(crate::mirror_guard::base_path(b, "log.md")).unwrap(), "one\n", "the base of the merge");
        assert_eq!(sync(b, s), Report::default());
        assert!(read(s, &aside[0]).is_none(), "picked on the device it was made on");
    }

    #[cfg(unix)]
    #[test]
    fn what_cannot_be_read_is_not_taken_for_deleted() {
        use std::os::unix::fs::PermissionsExt;
        let (a, server) = (tempfile::tempdir().unwrap(), tempfile::tempdir().unwrap());
        let (a, s) = (a.path(), server.path());
        write(a, "sub/one.md", "1\n");
        sync(a, s);
        std::fs::set_permissions(a.join("sub"), std::fs::Permissions::from_mode(0o000)).unwrap();
        if std::fs::read_dir(a.join("sub")).is_ok() {
            return; // root reads everything
        }
        let r = sync(a, s);
        std::fs::set_permissions(a.join("sub"), std::fs::Permissions::from_mode(0o755)).unwrap();
        assert_eq!(r, Report::default());
        assert!(read(s, "sub/one.md").is_some());
        assert!(Folder::of(&a.join("gone")).list().is_err(), "a vault that is not there is not an empty one");
    }

    #[test]
    fn a_name_set_aside_reads_back() {
        for rel in ["a.md", "x/b.tar.gz", "x/Makefile", "x/.hidden"] {
            assert_eq!(crate::sync_merge::original_of(&Folder::aside_name(rel, "my-laptop-1")).as_deref(), Some(rel));
        }
    }
}
