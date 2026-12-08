//! Long-lived remote shells an agent (atlas mcp) or the page talks to. Each is one `ssh -T <host>` running the remote
//! login shell, kept open between calls, so `cd`, variables and an activated environment stay. A command is written
//! to the shell followed by a marker line carrying its exit status; its output is what comes before the marker.
//! Sessions run with BatchMode (nobody can type into them): a host that wants a passphrase or 2FA is logged in to in
//! the page's login tab first (ssh.rs `login`). Everything sent and received goes to <cache>/sessions/<name>.log.
//! An open session is also recorded in <cache>/sessions/<name>.json (its host and settings) until it is closed: the
//! helper is restarted with the app, and a call naming a session it lost opens it again — a new shell, said so — rather
//! than failing while the agent still holds it open.
use crate::ssh::{self, Settings};
use serde_json::{json, Value};
use std::collections::HashMap;
use std::io::{Read, Write};
use std::process::{Child, ChildStdin, Command, Stdio};
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::{Arc, Condvar, LazyLock, Mutex};
use std::time::{Duration, Instant};

/// Longest a call blocks on a login: under the agent bridge's timeout; the agent calls again.
const CALL_WAIT: Duration = Duration::from_secs(25);

type Answer = Result<Value, String>;

struct Output {
    buf: Vec<u8>,
    /// bytes of `buf` already handed out
    taken: usize,
    /// ssh's stdout still open (the session's end; its stderr closes early, at `exec 2>&1`)
    open: bool,
}

pub struct Session {
    name: String,
    host: String,
    settings: Settings,
    child: Mutex<Child>,
    stdin: Mutex<ChildStdin>,
    out: Mutex<Output>,
    arrived: Condvar,
    log: Mutex<std::fs::File>,
    log_path: std::path::PathBuf,
    /// the connection had dropped and this is a new shell: said once, with the next command's answer
    reconnected: AtomicBool,
}

static SESSIONS: LazyLock<Mutex<HashMap<String, Arc<Session>>>> = LazyLock::new(Default::default);
/// session → the marker of a command still running
static PENDING: LazyLock<Mutex<HashMap<String, String>>> = LazyLock::new(Default::default);

fn lock<T>(m: &Mutex<T>) -> std::sync::MutexGuard<'_, T> {
    m.lock().unwrap_or_else(|e| e.into_inner())
}

fn log_dir() -> std::path::PathBuf {
    ssh::cache_dir().join("sessions")
}

impl Session {
    fn spawn(name: &str, host: &str, settings: &Settings) -> Result<Arc<Session>, String> {
        let argv = settings.argv(host, &["-T", "-o", "BatchMode=yes"]);
        let mut child = Command::new(&argv[0]).args(&argv[1..]).stdin(Stdio::piped()).stdout(Stdio::piped()).stderr(Stdio::piped()).spawn().map_err(|e| format!("{}: {e}", argv[0]))?;
        std::fs::create_dir_all(log_dir()).map_err(|e| e.to_string())?;
        let log_path = log_dir().join(format!("{name}.log"));
        let mut log = std::fs::OpenOptions::new().create(true).append(true).open(&log_path).map_err(|e| e.to_string())?;
        let _ = writeln!(log, "\n# {} session {name} on {host}", chrono::Local::now().format("%Y-%m-%d %H:%M:%S"));
        let (stdout, stderr) = (child.stdout.take(), child.stderr.take());
        let stdin = child.stdin.take().ok_or("no stdin")?;
        let s = Arc::new(Session {
            name: name.into(),
            host: host.into(),
            settings: settings.clone(),
            child: Mutex::new(child),
            stdin: Mutex::new(stdin),
            out: Mutex::new(Output { buf: Vec::new(), taken: 0, open: true }),
            arrived: Condvar::new(),
            log: Mutex::new(log),
            log_path,
            reconnected: AtomicBool::new(false),
        });
        // the shell's output, and ssh's own messages (a refused login) — read to their end before the session counts as
        // ended, so a refusal is in what `start` answers
        let errors = stderr.map(|e| {
            let s = s.clone();
            std::thread::spawn(move || s.pump(e))
        });
        if let Some(o) = stdout {
            let s = s.clone();
            std::thread::spawn(move || {
                s.pump(o);
                if let Some(e) = errors {
                    let _ = e.join();
                }
                lock(&s.out).open = false;
                s.arrived.notify_all();
            });
        }
        s.write("exec 2>&1\n")?; // the remote shell's errors in the same stream, in order
        Ok(s)
    }

    fn pump(&self, mut from: impl Read) {
        let mut chunk = [0u8; 65536];
        while let Ok(n @ 1..) = from.read(&mut chunk) {
            let _ = lock(&self.log).write_all(&chunk[..n]);
            lock(&self.out).buf.extend_from_slice(&chunk[..n]);
            self.arrived.notify_all();
        }
    }

    fn alive(&self) -> bool {
        lock(&self.out).open && matches!(lock(&self.child).try_wait(), Ok(None))
    }

    fn write(&self, text: &str) -> Result<(), String> {
        if let Ok(Some(status)) = lock(&self.child).try_wait() {
            return Err(format!("session {} has ended (ssh exited with {})", self.name, status.code().map_or("a signal".into(), |c| c.to_string())));
        }
        let mut stdin = lock(&self.stdin);
        stdin.write_all(text.as_bytes()).and_then(|_| stdin.flush()).map_err(|e| format!("session {}: {e}", self.name))
    }

    fn note(&self, line: &str) {
        let _ = lock(&self.log).write_all(line.as_bytes());
    }

    /// Waits up to `limit` for `marker` after what was handed out → (the text before it, its exit status), or what came
    /// so far and None.
    fn until(&self, marker: &str, limit: Duration) -> (String, Option<i32>) {
        let end = Instant::now() + limit;
        let mut out = lock(&self.out);
        loop {
            if let Some((stop, after, status)) = find_marker(&out.buf, out.taken, marker) {
                let text = String::from_utf8_lossy(&out.buf[out.taken..stop]).into_owned();
                out.taken = after;
                return (text, Some(status));
            }
            let left = end.saturating_duration_since(Instant::now());
            if left.is_zero() || !out.open {
                let text = String::from_utf8_lossy(&out.buf[out.taken..]).into_owned();
                out.taken = out.buf.len();
                return (text, None);
            }
            out = self.arrived.wait_timeout(out, left).unwrap_or_else(|e| e.into_inner()).0;
        }
    }

    fn end(&self) {
        let _ = lock(&self.child).kill();
    }
}

/// `\n?<marker> <status>\n` in `buf` from `from` → (where the text stops, where the line ends, the status).
fn find_marker(buf: &[u8], from: usize, marker: &str) -> Option<(usize, usize, i32)> {
    let m = format!("{marker} ");
    let m = m.as_bytes();
    let mut at = from;
    while let Some(i) = buf.get(at..)?.windows(m.len()).position(|w| w == m).map(|i| i + at) {
        let digits = &buf[i + m.len()..];
        let n = digits.iter().take_while(|b| b.is_ascii_digit()).count();
        if n > 0 && digits.get(n) == Some(&b'\n') {
            let status = std::str::from_utf8(&digits[..n]).ok()?.parse().ok()?;
            let stop = if i > from && buf[i - 1] == b'\n' { i - 1 } else { i };
            return Some((stop, i + m.len() + n + 1, status));
        }
        if n == digits.len() {
            return None; // the line is not complete yet
        }
        at = i + 1;
    }
    None
}

fn marker() -> String {
    format!("__ATLAS_{}__", ssh::token())
}

/// A shell on `host` over the shared connection, or ssh's answer when it needs a login first.
fn start(name: &str, host: &str, s: &Settings) -> Result<Result<Arc<Session>, String>, String> {
    let sess = Session::spawn(name, host, s)?;
    let m = marker();
    sess.write(&format!("printf '\\n{m} %s\\n' $?\n"))?;
    let (text, status) = sess.until(&m, Duration::from_secs(30));
    if status.is_none() {
        sess.end();
        return Ok(Err(if text.trim().is_empty() { "no answer".into() } else { text.trim().to_string() }));
    }
    Ok(Ok(sess))
}

pub fn open(p: &Value) -> Answer {
    let s = Settings::of(p);
    let host = p["host"].as_str().map(str::trim).filter(|h| !h.is_empty()).ok_or("host: a name from ssh_hosts, or user@host[:port]")?;
    let name = ssh::safe(p["name"].as_str().filter(|n| !n.is_empty()).unwrap_or(host), ".-");
    open_named(&s, host, &name)
}

fn open_named(s: &Settings, host: &str, name: &str) -> Answer {
    if lock(&SESSIONS).get(name).is_some_and(|x| x.alive()) {
        return Ok(json!({ "session": name, "reused": true }));
    }
    let mut made = start(name, host, s)?;
    if made.is_err() && !s.connected(host) {
        if !ssh::login(s, host, CALL_WAIT, ssh::Asker::Background("a shell session (an agent or another plugin)")) {
            return Ok(json!({ "waiting_for_login": host, "message": format!("{host} needs the user to log in (passphrase / 2FA): Atlas offered it in its status bar. Call ssh_open again once connected.") }));
        }
        made = start(name, host, s)?;
    }
    let sess = made.map_err(|why| format!("could not open a shell on {host}: {why}"))?;
    remember(name, host, s);
    lock(&SESSIONS).insert(name.to_string(), sess);
    Ok(json!({ "session": name, "host": host }))
}

fn record(name: &str) -> std::path::PathBuf {
    log_dir().join(format!("{}.json", ssh::safe(name, ".-")))
}

/// Notes an open session (its host and settings) for a helper started later.
fn remember(name: &str, host: &str, s: &Settings) {
    let _ = std::fs::create_dir_all(log_dir());
    let _ = std::fs::write(record(name), json!({ "host": host, "settings": s.raw() }).to_string());
}

fn forget(name: &str) {
    let _ = std::fs::remove_file(record(name));
}

/// A session opened before this helper started (the app restarted) and never closed → its host and settings.
fn remembered(name: &str) -> Option<(String, Settings)> {
    let v: Value = serde_json::from_str(&std::fs::read_to_string(record(name)).ok()?).ok()?;
    Some((v["host"].as_str()?.to_string(), Settings::of(&v)))
}

/// The session a call names; one whose connection dropped, or that an earlier helper had open, is opened again first
/// (logging in if the host asks).
fn get(p: &Value) -> Result<Arc<Session>, String> {
    let name = p["session"].as_str().unwrap_or_default();
    // the lock is taken and dropped in its own statement: a guard in the `match` head would live through every arm,
    // and the "no session" arm locks again (a deadlock that hung the whole helper)
    let known = lock(&SESSIONS).get(name).cloned();
    let (settings, host) = match known {
        Some(sess) if sess.alive() => return Ok(sess),
        Some(sess) => (sess.settings.clone(), sess.host.clone()),
        None => match remembered(name) {
            Some((host, settings)) => (settings, host),
            None => {
                let mut open: Vec<String> = lock(&SESSIONS).keys().cloned().collect();
                open.sort();
                return Err(format!("no session {name:?}; open one first (open: {open:?})"));
            }
        },
    };
    lock(&PENDING).remove(name);
    let again = open_named(&settings, &host, name)?;
    if again.get("waiting_for_login").is_some() {
        return Err(format!("session {name:?} on {host} has to be opened again; {}", again["message"].as_str().unwrap_or_default()));
    }
    let fresh = lock(&SESSIONS).get(name).cloned().ok_or("the session went away")?;
    fresh.reconnected.store(true, Ordering::Relaxed);
    Ok(fresh)
}

/// Said once, with the first answer from a session opened again.
fn tell_reconnected(sess: &Session, answer: &mut Value) {
    if sess.reconnected.swap(false, Ordering::Relaxed) {
        answer["reconnected"] = json!("the session had ended (its connection dropped, or Atlas restarted): this is a new shell — cd, variables and environments are reset, and a command that was running is not followed any more");
    }
}

fn seconds(v: &Value, default: f64) -> Duration {
    Duration::from_secs_f64(v.as_f64().filter(|s| *s > 0.0).unwrap_or(default))
}

pub fn run(p: &Value) -> Answer {
    let sess = get(p)?;
    if lock(&PENDING).contains_key(&sess.name) {
        return Err("a command is still running in this session: read its output first, or send it input".into());
    }
    let command = p["command"].as_str().ok_or("command: the shell command to run")?;
    let m = marker();
    sess.note(&format!("\n$ {command}\n"));
    sess.write(&format!("{command}\nprintf '\\n{m} %s\\n' $?\n"))?;
    let (output, status) = sess.until(&m, seconds(&p["timeout"], 30.0));
    let mut answer = json!({ "output": output });
    tell_reconnected(&sess, &mut answer);
    match status {
        None => {
            lock(&PENDING).insert(sess.name.clone(), m);
            answer["running"] = json!(true);
        }
        Some(code) => answer["exit"] = json!(code),
    }
    Ok(answer)
}

pub fn read(p: &Value) -> Answer {
    let sess = get(p)?;
    // taken in its own statement, as in `get`: held through the match it would deadlock on the `remove` below and
    // block every other call for the whole wait
    let pending = lock(&PENDING).get(&sess.name).cloned();
    let mut answer = match pending {
        None => json!({ "output": "", "running": false }),
        Some(m) => match sess.until(&m, seconds(&p["wait"], 10.0)) {
            (output, None) => json!({ "output": output, "running": true }),
            (output, Some(code)) => {
                lock(&PENDING).remove(&sess.name);
                json!({ "output": output, "exit": code })
            }
        },
    };
    tell_reconnected(&sess, &mut answer);
    Ok(answer)
}

pub fn send(p: &Value) -> Answer {
    let sess = get(p)?;
    let text = p["text"].as_str().ok_or("text: the line to type")?;
    sess.note(&format!("\n> {text}\n"));
    sess.write(&if text.ends_with('\n') { text.to_string() } else { format!("{text}\n") })?;
    let mut answer = json!({ "sent": true });
    tell_reconnected(&sess, &mut answer);
    Ok(answer)
}

pub fn close(p: &Value) -> Answer {
    let name = p["session"].as_str().unwrap_or_default();
    let Some(sess) = lock(&SESSIONS).get(name).cloned() else {
        // one an earlier helper had open is only forgotten, not opened to be closed
        return if std::fs::metadata(record(name)).is_ok() {
            forget(name);
            Ok(json!({ "closed": name }))
        } else {
            Err(format!("no session {name:?}"))
        };
    };
    forget(&sess.name);
    lock(&SESSIONS).remove(&sess.name);
    lock(&PENDING).remove(&sess.name);
    sess.end();
    Ok(json!({ "closed": sess.name }))
}

pub fn list(_p: &Value) -> Answer {
    let root = ssh::absolute(std::path::Path::new(&std::env::var("ATLAS_ROOT").unwrap_or_else(|_| ".".into())));
    let pending = lock(&PENDING).clone();
    let mut out: Vec<Value> = lock(&SESSIONS)
        .values()
        .map(|s| {
            let log = s.log_path.strip_prefix(&root).unwrap_or(&s.log_path).to_string_lossy().into_owned();
            json!({ "session": s.name, "host": s.host, "alive": s.alive(), "running": pending.contains_key(&s.name), "log": log })
        })
        .collect();
    out.sort_by(|a, b| a["session"].as_str().cmp(&b["session"].as_str()));
    Ok(Value::Array(out))
}

/// The live sessions on `host`, by name.
pub fn on_host(host: &str) -> Vec<String> {
    let mut names: Vec<String> = lock(&SESSIONS).values().filter(|s| s.host == host && s.alive()).map(|s| s.name.clone()).collect();
    names.sort();
    names
}

/// Every session on `host` ended (its connection was closed).
pub fn end_host(host: &str) {
    let gone: Vec<Arc<Session>> = {
        let mut all = lock(&SESSIONS);
        let names: Vec<String> = all.values().filter(|s| s.host == host).map(|s| s.name.clone()).collect();
        names.iter().filter_map(|n| all.remove(n)).collect()
    };
    for s in gone {
        forget(&s.name);
        lock(&PENDING).remove(&s.name);
        s.end();
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    /// A call naming a session nobody opened answers "no session" — it once deadlocked on the sessions' lock, held
    /// through the `match` that looked the name up, and hung the helper for every later call.
    #[test]
    fn a_session_never_opened_is_an_error_not_a_hang() {
        let (tx, rx) = std::sync::mpsc::channel();
        std::thread::spawn(move || {
            let _ = tx.send(read(&json!({ "session": "never-opened" })).unwrap_err());
        });
        let why = rx.recv_timeout(Duration::from_secs(5)).expect("answered, not hung");
        assert!(why.contains("no session"), "{why}");
    }

    #[test]
    fn an_open_session_is_remembered_by_the_next_helper_until_closed() {
        let t = tempfile::tempdir().unwrap();
        std::env::set_var("ATLAS_PLUGIN_CACHE", t.path());
        let s = Settings::of(&json!({ "settings": { "config": "/home/u/.ssh/config", "persist": "8h" } }));
        remember("runs", "cluster", &s);
        let (host, again) = remembered("runs").expect("recorded");
        assert_eq!(host, "cluster");
        assert_eq!(again.persist(), "8h");
        assert_eq!(again.raw()["config"], "/home/u/.ssh/config");
        assert!(remembered("other").is_none());
        assert_eq!(close(&json!({ "session": "runs" })).unwrap()["closed"], "runs", "a lost session is closed by forgetting it");
        assert!(remembered("runs").is_none());
        assert!(close(&json!({ "session": "runs" })).is_err());
    }

    #[test]
    fn a_marker_ends_the_output_only_once_its_line_is_complete() {
        let b = b"hello\n__M__ 0\nnext\n__M__ 12";
        assert_eq!(find_marker(b, 0, "__M__"), Some((5, 14, 0)));
        assert_eq!(find_marker(b, 14, "__M__"), None, "no newline after the status yet");
        let b = b"said __M__ x\n__M__ 3\n";
        assert_eq!(find_marker(b, 0, "__M__"), Some((12, 21, 3)), "a mention that is not the marker line is output");
    }
}
