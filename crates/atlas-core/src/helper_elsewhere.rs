//! A plugin whose program cannot run on this device (the calendar's engine on a phone) is asked on the server the vault
//! is synced with: the same plugin over the same files. Its settings and secrets are the server's, so no password has
//! to be on the device, and a page or an app asks as it always does (docs/guides/PLUGIN-API.md, `atlas.helper.call`).
use crate::mirror_guard::{Bytes, Remote};
use crate::plugins::Plugin;
use crate::{Error, Result};
use std::path::Path;
use std::time::Duration;

/// Where the call of `named` (an id, or `@role`) goes when it cannot be answered here; `None`: it is this device's.
pub fn server_for(root: &Path, off: &[String], named: &str) -> Option<Remote> {
    let mirror = crate::mirror_guard::mirror_of(root)?;
    only_elsewhere(&crate::plugins::list(root), off, named).then(|| Remote {
        mirror,
        holder: crate::mirror_guard::device_id(),
        store: crate::secrets::Store::for_vault(root),
        bytes: Bytes::of(root),
    })
}

/// Whether nothing here can answer for `named`, and the only reason is the kind of device this is.
fn only_elsewhere(plugins: &[Plugin], off: &[String], named: &str) -> bool {
    let away = |p: &Plugin| p.not_here.is_some() && p.error.is_none() && !off.contains(&p.id);
    match named.strip_prefix('@') {
        Some(role) => crate::plugins::provider(plugins, off, role).is_none() && plugins.iter().any(|p| away(p) && p.provides.iter().any(|r| r == role)),
        None => plugins.iter().any(|p| p.id == named && away(p)),
    }
}

/// Asks `named`'s program on the server; `call` as this core got it. Never sent twice: it may write something.
pub fn ask(server: &Remote, named: &str, call: serde_json::Value, timeout: Duration) -> Result<serde_json::Value> {
    let text = server.post_once(&format!("plugins/{named}/helper"), call, timeout + Duration::from_secs(5)).map_err(|e| match e.status {
        Some(_) => Error::Other(anyhow::anyhow!("the server says: {}", e.why)),
        None => {
            eprintln!("atlas: {named} is asked on the vault's server: {}", e.why); // an address and a socket's words: for the log
            Error::Other(anyhow::anyhow!("this runs on the vault's server, which does not answer now"))
        }
    })?;
    serde_json::from_str(&text).map_err(|e| Error::Other(anyhow::anyhow!("the server's answer cannot be read: {e}")))
}

#[cfg(test)]
#[allow(clippy::disallowed_methods)]
mod tests {
    use super::*;

    #[test]
    fn only_what_this_kind_of_device_cannot_run_is_asked_on_the_server() {
        let d = tempfile::tempdir().unwrap();
        let here = serde_json::to_value(crate::platform::Platform::current()).unwrap();
        let here = here.as_str().unwrap();
        let add = |id: &str, more: &str| {
            let dir = d.path().join(".atlas/plugins").join(id);
            std::fs::create_dir_all(&dir).unwrap();
            std::fs::write(dir.join("main.js"), "").unwrap();
            std::fs::write(dir.join("plugin.toml"), format!("title = \"{id}\"\nversion = \"1.0.0\"\n{more}")).unwrap();
        };
        add("away", &format!("provides = [\"calendar\"]\n[platforms]\n{here} = \"no\"\n"));
        add("near", &format!("provides = [\"catalog\"]\n[platforms]\n{here} = \"works\"\n"));
        let plugins = crate::plugins::list(d.path());
        let away = |off: &[String], named: &str| only_elsewhere(&plugins, off, named);
        assert_eq!(["@calendar", "away", "@catalog", "near", "@nobody", "nobody"].map(|n| away(&[], n)), [true, true, false, false, false, false]);
        assert!(!away(&["away".into()], "@calendar"), "switched off is off everywhere");
        assert!(server_for(d.path(), &[], "@calendar").is_none(), "a vault with no server");
    }
}
