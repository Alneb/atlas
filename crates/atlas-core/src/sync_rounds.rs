//! When Atlas's own sync runs, and for which vault: a local vault with a copy on a server (`mirror`), switched on for
//! this device (`own_sync` in the vault list), and whose folder Syncthing does not share. A round (sync_round.rs) runs
//! beside the mirror's catch-up (mirror_guard.rs): that one brings what Atlas wrote on the server within a minute, the
//! round everything else, both ways: large files, what other programs changed, deletions, ordinary folders.
use crate::mirror_guard::{Bytes, Remote};
use crate::sync_disk::{Folder, Here, STATE};
use crate::sync_net::Server;
use crate::sync_round::{round, Outcome, Report, Said};
use crate::vault_write::cache;
use std::path::Path;
use std::time::Duration;

/// Between two rounds of a vault a page shows: with nothing changed, a look at each file's times and one short answer.
const EVERY: Duration = Duration::from_secs(60);
/// The same for a vault no page shows.
const EVERY_UNSHOWN: Duration = Duration::from_secs(15 * 60);

pub fn due(since: Duration, shown: bool) -> bool {
    since >= if shown { EVERY } else { EVERY_UNSHOWN }
}

/// Whether this device's vault list has Atlas's own sync on for `root`.
pub fn on(root: &Path) -> bool {
    let root = root.to_string_lossy();
    crate::vaults::list(&crate::vaults::list_file()).iter().any(|v| v.path == root && v.own_sync && v.mirror.is_some())
}

/// Runs a round now; `None` when it is not this process's to run (switched off, or another process is at it).
pub fn run(link: &Remote, root: &Path, said: Said) -> Option<Outcome<Report>> {
    // asked again each time: Syncthing may have been given the folder since the vault was opened
    if link.bytes != Bytes::Rounds || Bytes::of(root) != Bytes::Rounds {
        return None;
    }
    let one = || -> Outcome<Report> {
        let near = Here { folder: Folder::of(root), device: link.holder.clone() };
        near.folder.sweep();
        let mut synced = near.folder.synced();
        let report = round(&near, &Server { link, root }, &mut synced, said, |p| near.folder.may_touch(p))?;
        near.folder.tidy(&synced)?;
        Ok(report)
    };
    // `atlas mcp` and the app both open the vault: two rounds at once would write over each other's notes of what is synced
    match cache::alone(&root.join(STATE).join("lock"), one) {
        Ok(ran) => ran,
        Err(e) => Some(Err(e.to_string())),
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn a_vault_no_page_shows_is_synced_less_often() {
        assert!(due(EVERY, true) && !due(EVERY, false) && due(EVERY_UNSHOWN, false));
        assert!(!due(Duration::from_secs(30), true));
    }
}
