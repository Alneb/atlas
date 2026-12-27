//! Atlas's own sync end to end: a server core behind its password sign-in and two devices' folders, each round over HTTP
//! as the app makes it. What a round decides, and that it loses nothing when cut off, is tested in `sync_plan.rs` and
//! `sync_round.rs`; here, that the pieces fit.
#![allow(clippy::disallowed_methods)] // a test writes its fixtures directly
use atlas_core::auth::{hash_password, Auth, AuthMode, ServerSettings};
use atlas_core::mirror_guard::{Bytes, LeaseGuard, Remote};
use atlas_core::server::{serve_on, Listen};
use atlas_core::service_signin::{keep, Cookie};
use atlas_core::sync_disk::{Folder, Here};
use atlas_core::sync_net::{Server, PIECE};
use atlas_core::sync_round::{round, Report, Said};
use atlas_core::vault_write::{ContentHash, WriteGuard, WriteKind};
use std::path::{Path, PathBuf};
use std::sync::Arc;

struct Device {
    vault: PathBuf,
    link: Arc<Remote>,
}

impl Device {
    async fn sync(&self) -> Report {
        let r = self.round().await;
        assert!(r.failed.is_empty(), "{r:?}");
        r
    }
    async fn round(&self) -> Report {
        let (vault, link) = (self.vault.clone(), self.link.clone());
        tokio::task::spawn_blocking(move || {
            let near = Here { folder: Folder::of(&vault), device: link.holder.clone() };
            let mut synced = near.folder.synced();
            let far = Server { link: &link, root: &vault };
            let r = round(&near, &far, &mut synced, Said::Nothing, |p| near.folder.may_touch(p)).unwrap();
            near.folder.tidy(&synced).unwrap();
            r
        })
        .await
        .unwrap()
    }
    fn write(&self, rel: &str, bytes: &[u8]) {
        put(&self.vault, rel, bytes);
    }
}

fn put(root: &Path, rel: &str, bytes: &[u8]) {
    std::fs::create_dir_all(root.join(rel).parent().unwrap()).unwrap();
    std::fs::write(root.join(rel), bytes).unwrap();
}

fn read(root: &Path, rel: &str) -> Option<Vec<u8>> {
    std::fs::read(root.join(rel)).ok()
}

#[tokio::test(flavor = "multi_thread")]
async fn two_devices_and_a_server_have_the_same_files() {
    let (server, laptop, phone, keys, secrets) = (tempfile::tempdir().unwrap(), tempfile::tempdir().unwrap(), tempfile::tempdir().unwrap(), tempfile::tempdir().unwrap(), tempfile::tempdir().unwrap());
    let settings = ServerSettings { auth: AuthMode::Password, password_hash: Some(hash_password("a long password").unwrap()), ..Default::default() };
    let srv = serve_on(server.path().to_path_buf(), Listen::Server { addr: "127.0.0.1:0".parse().unwrap(), auth: Box::new(Auth::new(settings, keys.path().join("server.json"))) }).await.unwrap();
    let base = format!("http://127.0.0.1:{}", srv.port());
    let http = reqwest::Client::builder().redirect(reqwest::redirect::Policy::none()).build().unwrap();
    let ok = http.post(format!("{base}/login")).header("origin", &base).form(&[("password", "a long password"), ("next", "/")]).send().await.unwrap();
    let session = ok.headers()["set-cookie"].to_str().unwrap().split(';').next().unwrap().to_string();
    let (name, value) = session.split_once('=').unwrap();
    let device = |id: &str, vault: &Path| {
        let store = atlas_core::secrets::Store::in_dir(secrets.path(), vault);
        keep(&store, "127.0.0.1", vec![Cookie { name: name.into(), value: value.into(), domain: "127.0.0.1".into(), host_only: true, path: "/".into(), secure: false, expires: None }]).unwrap();
        Device { vault: vault.to_path_buf(), link: Arc::new(Remote { mirror: format!("{base}/"), holder: id.into(), store, bytes: Bytes::Mirror }) }
    };
    let (a, b) = (device("laptop", laptop.path()), device("phone", phone.path()));

    // a file of several pieces, one of a whole number of them, an empty one; and one that never travels
    let film: Vec<u8> = (0..PIECE * 2 + 12345).map(|i| (i * 31 % 251) as u8).collect();
    a.write("media/film.mkv", &film);
    a.write("media/even.bin", &film[..PIECE]);
    a.write("empty.md", b"");
    // the same content under several names, on their way at the same moment
    let twins: Vec<String> = (0..20).map(|i| format!("twins/{i}.bin")).collect();
    twins.iter().for_each(|t| a.write(t, &film[..PIECE + 7]));
    a.write("log.md", b"one\n");
    a.write("code/.env", b"TOKEN=1\n");
    a.write(".atlas/plugins/demo/bin/demo", b"#!/bin/sh\n");
    #[cfg(unix)]
    std::fs::set_permissions(laptop.path().join(".atlas/plugins/demo/bin/demo"), std::os::unix::fs::PermissionsExt::from_mode(0o755)).unwrap();
    a.sync().await;
    b.sync().await;
    // a program is one on every copy, and nothing else is
    #[cfg(unix)]
    for root in [server.path(), phone.path()] {
        let mode = |rel: &str| std::os::unix::fs::PermissionsExt::mode(&std::fs::metadata(root.join(rel)).unwrap().permissions()) & 0o111;
        assert_ne!(mode(".atlas/plugins/demo/bin/demo"), 0);
        assert_eq!(mode("log.md"), 0);
    }
    for (rel, bytes) in [("media/film.mkv", &film[..]), ("media/even.bin", &film[..PIECE]), ("empty.md", b""), ("log.md", b"one\n")] {
        assert!(read(server.path(), rel).as_deref() == Some(bytes), "{rel} on the server");
        assert!(read(&b.vault, rel).as_deref() == Some(bytes), "{rel} on the phone");
    }
    for t in &twins {
        assert!([server.path(), &b.vault].iter().all(|v| read(v, t).as_deref() == Some(&film[..PIECE + 7])), "{t}");
    }
    assert!(read(server.path(), "code/.env").is_none() && read(&b.vault, "code/.env").is_none());

    // another program changes one file and deletes another, with no Atlas running
    b.write("log.md", b"one\ntwo\n");
    std::fs::remove_file(b.vault.join("empty.md")).unwrap();
    let r = b.sync().await;
    assert_eq!((r.sent, r.deleted, r.later), (1, 1, 0), "{r:?}");
    let r = a.sync().await;
    assert_eq!((r.brought, r.deleted), (1, 1), "{r:?}");
    assert_eq!(read(&a.vault, "log.md").as_deref(), Some(&b"one\ntwo\n"[..]));
    assert!(read(&a.vault, "empty.md").is_none());
    let trashed = |root: &Path| std::fs::read_dir(root.join(".atlas/trash")).map_or(0, |d| d.count());
    assert_eq!((trashed(server.path()), trashed(&a.vault)), (1, 1), "deleted into the trash, on the server too");

    // both change one file: the second to sync keeps its version beside the server's
    a.write("log.md", b"one, on the laptop\n");
    b.write("log.md", b"one, on the phone\n");
    a.sync().await;
    assert_eq!(b.sync().await.clashes, ["log.md"]);
    assert_eq!(read(&b.vault, "log.md").as_deref(), Some(&b"one, on the laptop\n"[..]));
    let left = atlas_core::sync_merge::left_copies(&b.vault, Some("log.md"));
    assert_eq!(left.len(), 1);
    assert_eq!(read(&b.vault, &left[0].path).as_deref(), Some(&b"one, on the phone\n"[..]));

    // the catch-up beside the rounds brings and undoes nothing: what another program deleted or put back here is the
    // round's to carry; and the version set aside is this device's alone — changing it asks the server nothing
    let put = http.put(format!("{base}/api/file")).header("x-atlas", "1").header("cookie", &session).json(&serde_json::json!({ "path": "gone.md", "text": "a while\n" }));
    assert!(put.send().await.unwrap().status().is_success());
    let link = Remote { mirror: format!("{base}/"), holder: "phone".into(), store: atlas_core::secrets::Store::in_dir(secrets.path(), phone.path()), bytes: Bytes::Rounds };
    let guard = Arc::new(LeaseGuard::new(phone.path(), link));
    let catch_up = |g: Arc<LeaseGuard<Remote>>| tokio::task::spawn_blocking(move || g.catch_up());
    b.sync().await;
    assert!(read(&b.vault, "gone.md").is_some(), "a new file of the server's comes");
    b.write("back.md", b"first\n");
    b.sync().await;
    b.write("back.md", b"second\n");
    b.sync().await;
    b.write("back.md", b"first\n"); // as `git checkout` does
    catch_up(guard.clone()).await.unwrap();
    b.sync().await;
    assert_eq!(read(server.path(), "back.md").as_deref(), Some(&b"first\n"[..]));
    // a file that becomes a program later is one everywhere
    #[cfg(unix)]
    {
        use std::os::unix::fs::PermissionsExt;
        a.write("tools/run.sh", b"#!/bin/sh\n");
        a.sync().await;
        b.sync().await;
        std::fs::set_permissions(a.vault.join("tools/run.sh"), PermissionsExt::from_mode(0o755)).unwrap();
        a.sync().await;
        b.sync().await;
        assert_ne!(std::fs::metadata(b.vault.join("tools/run.sh")).unwrap().permissions().mode() & 0o111, 0);
    }
    b.sync().await;
    std::fs::remove_file(phone.path().join("gone.md")).unwrap();
    catch_up(guard.clone()).await.unwrap();
    assert_eq!(read(&b.vault, "gone.md"), None);
    b.sync().await;
    assert_eq!(read(server.path(), "gone.md"), None);
    b.write("old/deep/x.md", b"x\n");
    b.sync().await;
    std::fs::remove_dir_all(phone.path().join("old")).unwrap();
    b.sync().await;
    assert!(!server.path().join("old").exists(), "a folder deleted here is not left there empty");
    let (g, aside) = (guard.clone(), left[0].path.clone());
    let was = ContentHash::of(b"one, on the phone\n");
    tokio::task::spawn_blocking(move || g.before(&aside, &WriteKind::Write, Some(was))).await.unwrap().unwrap();
    assert!(read(&b.vault, &left[0].path).is_some());

    // a folder the server cannot read is not deleted here, and a version sent twice (its answer lost) is one change
    #[cfg(unix)]
    {
        use std::os::unix::fs::PermissionsExt;
        a.write("sub/kept.md", b"kept\n");
        a.sync().await;
        let mode = |m| std::fs::set_permissions(server.path().join("sub"), PermissionsExt::from_mode(m)).unwrap();
        mode(0o000);
        tokio::time::sleep(std::time::Duration::from_secs(6)).await; // the server's last listing is good for 5 s
        let r = a.sync().await;
        mode(0o755);
        assert_eq!((r.deleted, read(&a.vault, "sub/kept.md").as_deref()), (0, Some(&b"kept\n"[..])));
    }
    // two devices with the same new files, sending them at the same moment
    for i in 0..24 {
        let (rel, bytes) = (format!("both/{i}.bin"), &film[i..PIECE + 9 + i]);
        a.write(&rel, bytes);
        b.write(&rel, bytes);
    }
    let (ra, rb) = tokio::join!(a.round(), b.round());
    assert!(ra.failed.is_empty() && rb.failed.is_empty(), "{ra:?}\n{rb:?}");
    a.sync().await;
    b.sync().await;
    for i in 0..24 {
        assert!(read(server.path(), &format!("both/{i}.bin")).as_deref() == Some(&film[i..PIECE + 9 + i]), "{i}");
    }
    // the server says why in words, whoever words it
    let bad = http.get(format!("{base}/api/resolve")).header("x-atlas", "1").header("cookie", &session).send().await.unwrap();
    assert_eq!(bad.status(), 400);
    let said: serde_json::Value = serde_json::from_str(&bad.text().await.unwrap()).unwrap();
    assert!(said["error"].as_str().unwrap().contains("target"), "{said}");
    let found = http.get(format!("{base}/api/resolve?target=log%7Cthe%20note%23x&from=x.md")).header("x-atlas", "1").header("cookie", &session).send().await.unwrap();
    assert_eq!(found.text().await.unwrap(), r#"{"path":"log.md"}"#);
    drop(srv);
}
