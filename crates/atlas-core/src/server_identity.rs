//! How local programs find the Atlas core serving a vault and prove it is the expected one.
//!
//! `.atlas/cache/server.json` names the address, the workspace root and a random nonce made for that run of the
//! core. Identity is checked by asking the core itself (`GET /api/identity`, through the same guard as every
//! API route): the answer must name this workspace and echo the nonce from the file. The pid in the file is
//! informational only: inside a PID namespace the core's pid is not visible (and may collide with an unrelated
//! process) even though its loopback address is reachable.
use crate::api::ServerFile;
use serde::{Deserialize, Serialize};
use std::io::{Read, Write};
use std::path::Path;
use std::time::Duration;

/// What `GET /api/identity` answers (only to an authenticated request, behind the core's guard).
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct ServerIdentity {
    pub root: String,
    pub nonce: String,
    pub pid: u32,
}

/// An unguessable value written to `server.json` for one served run of a vault.
pub fn new_nonce() -> String {
    crate::auth::random_hex(16)
}

/// The running server named by the vault's `.atlas/cache/server.json`, if it is readable.
pub fn read_file(root: &Path) -> Option<ServerFile> {
    let text = std::fs::read_to_string(root.join(".atlas/cache/server.json")).ok()?;
    serde_json::from_str(&text).ok()
}

/// The address of a server named by `file`, with its vault's path prefix ("" or `/v/<name>`).
pub fn base_of(file: &ServerFile) -> String {
    format!("http://127.0.0.1:{}{}", file.port, file.path)
}

/// Whether `shown` (from `server.json` or the core's own answer) names the vault at `root`.
pub fn root_matches(shown: &str, root: &Path) -> bool {
    let expected = crate::paths::real(root).unwrap_or_else(|_| root.to_path_buf());
    let shown = Path::new(shown);
    shown == expected || crate::paths::real(shown).is_ok_and(|p| p == expected)
}

/// Whether `id` is the core that wrote `file` for the vault at `root`: the workspace matches and, when the file
/// has a nonce, the core echoes it. Files written by an older Atlas have no nonce; they are judged by root alone.
pub fn matches(file: &ServerFile, id: &ServerIdentity, root: &Path) -> bool {
    root_matches(&id.root, root) && root_matches(&file.root, root) && (file.nonce.is_empty() || crate::local_lock::same(&file.nonce, &id.nonce))
}

/// What a synchronous identity probe found.
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum Probe {
    /// `GET /api/identity` answered and the identity matches this vault and `server.json`.
    Live,
    /// An Atlas answered but turned this request away (its own reason).
    Refused(String),
    /// Something accepted a connection on the listed port but gave no usable HTTP answer (a busy or closing core).
    Unresponsive,
    /// Nothing listened on the listed port.
    Unreachable,
    /// Something answered but is not the core that wrote `server.json` for this vault.
    Mismatch,
}

/// Ask the core named by `file` who it is, synchronously (for the desktop's capture/launch paths, which are not async).
/// Uses this machine's local key when one exists (a locked core or server mode); an open local core needs none.
pub fn probe(file: &ServerFile, root: &Path) -> Probe {
    if !root_matches(&file.root, root) {
        return Probe::Mismatch;
    }
    let base = base_of(file);
    let key = crate::auth::local_key(file.port).map(|k| format!("authorization: Bearer {k}\r\n")).unwrap_or_default();
    let (status, body) = match http_get(&base, "/api/identity", &key) {
        Http::Response(status, body) => (status, body),
        Http::Connected => return Probe::Unresponsive,
        Http::Unreachable => return Probe::Unreachable,
    };
    match status {
        401 | 403 => Probe::Refused(refusal(&body)),
        // an older core has no /api/identity: judge it by its workspace answer, as `Server::reach` did before
        404 => match http_get(&base, "/api/workspace", &key) {
            Http::Response(200, body) => match serde_json::from_str::<serde_json::Value>(&body) {
                Ok(info) if info["root"].as_str().is_some_and(|r| root_matches(r, root)) => Probe::Live,
                _ => Probe::Mismatch,
            },
            Http::Response(401 | 403, body) => Probe::Refused(refusal(&body)),
            Http::Response(..) => Probe::Mismatch,
            Http::Connected => Probe::Unresponsive,
            Http::Unreachable => Probe::Unreachable,
        },
        200 => match serde_json::from_str::<ServerIdentity>(&body) {
            Ok(id) if matches(file, &id, root) => Probe::Live,
            _ => Probe::Mismatch,
        },
        _ => Probe::Mismatch,
    }
}

fn refusal(body: &str) -> String {
    serde_json::from_str::<serde_json::Value>(body).ok().and_then(|v| v["error"].as_str().map(str::to_string)).unwrap_or_else(|| "refused".into())
}

enum Http {
    Response(u16, String),
    /// A TCP connection was accepted but no valid HTTP answer came (timeout, or the peer hung up).
    Connected,
    /// No connection could be made (nothing listening).
    Unreachable,
}

/// One synchronous HTTP GET to the core on loopback. No HTTP client library: the capture box and desktop launch path
/// must stay small and must not start a Tokio runtime just to discover a server.
fn http_get(base: &str, path: &str, key: &str) -> Http {
    let Some(rest) = base.strip_prefix("http://") else { return Http::Unreachable };
    let (host, prefix) = match rest.split_once('/') {
        Some((h, p)) => (h, format!("/{}", p.trim_end_matches('/'))),
        None => (rest, String::new()),
    };
    let Ok(at) = host.parse::<std::net::SocketAddr>() else { return Http::Unreachable };
    let Ok(mut stream) = std::net::TcpStream::connect_timeout(&at, Duration::from_millis(800)) else { return Http::Unreachable };
    let _ = stream.set_read_timeout(Some(Duration::from_secs(3)));
    let _ = stream.set_write_timeout(Some(Duration::from_secs(3)));
    let req = format!("GET {prefix}{path} HTTP/1.1\r\nHost: {host}\r\nx-atlas: 1\r\n{key}connection: close\r\n\r\n");
    if stream.write_all(req.as_bytes()).is_err() {
        return Http::Connected;
    }
    let mut raw = Vec::new();
    if stream.read_to_end(&mut raw).is_err() {
        return Http::Connected;
    }
    let text = String::from_utf8_lossy(&raw);
    let Some((head, rest)) = text.split_once("\r\n\r\n") else { return Http::Connected };
    let Some(status) = head.lines().next().and_then(|l| l.split_whitespace().nth(1)).and_then(|s| s.parse::<u16>().ok()) else {
        return Http::Connected;
    };
    let chunked = head.lines().any(|l| {
        let l = l.to_ascii_lowercase();
        l.starts_with("transfer-encoding:") && l.contains("chunked")
    });
    Http::Response(status, if chunked { dechunk(rest) } else { rest.to_string() })
}

fn dechunk(mut rest: &str) -> String {
    let mut out = String::new();
    while let Some((size, tail)) = rest.split_once("\r\n") {
        let n = usize::from_str_radix(size.trim(), 16).unwrap_or(0);
        if n == 0 || tail.len() < n {
            break;
        }
        out.push_str(&tail[..n]);
        rest = tail[n..].trim_start_matches("\r\n");
    }
    out
}
