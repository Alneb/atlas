//! The omp plugin's helper (plugin.toml `[helper]`): `transcript` (a tab's omp conversation read for the rendered view,
//! with the bridge's live state), `conversations` (this vault's, newest first), `control` (a command for the bridge
//! inside the tab's omp) and `spend` (what omp spent, by hour and by model). Each call runs in a thread of its own
//! (`serve_threads`): a view's long poll holds up no other call.
use atlas_plugin::SharedMethods;
use omp::{bridge_alive, conversations, find, is_id, piece, report, report_path, tab_file, Spend};
use serde_json::{json, Value};
use std::io::Write;
use std::path::{Path, PathBuf};
use std::sync::{Arc, Mutex};
use std::time::Duration;

/// omp's agent folder: the plugin's `account` setting (PI_CODING_AGENT_DIR), else `$PI_CODING_AGENT_DIR`, else
/// `~/.omp/agent`.
fn agent_dir(p: &Value, home: &Path) -> PathBuf {
    let set = p["settings"]["account"].as_str().map(str::trim).filter(|s| !s.is_empty()).map(str::to_string);
    let raw = set.or_else(|| std::env::var("PI_CODING_AGENT_DIR").ok().filter(|s| !s.is_empty()));
    match raw {
        Some(s) if s == "~" => home.to_path_buf(),
        Some(s) => s.strip_prefix("~/").map_or_else(|| PathBuf::from(&s), |rest| home.join(rest)),
        None => home.join(".omp/agent"),
    }
}

fn err(why: String) -> atlas_plugin::Error {
    atlas_plugin::Error { status: None, why }
}

fn modified(f: &Path) -> u64 {
    std::fs::metadata(f).and_then(|m| m.modified()).ok().and_then(|t| t.duration_since(std::time::UNIX_EPOCH).ok()).map_or(0, |d| d.as_millis() as u64)
}

/// `transcript { tab?, id?, from, tail?, wait? }` → a piece of the conversation (lib.rs `piece`) with its `id`, and —
/// for a tab whose omp runs the bridge — `live`, `cost`, the context used and `omp` (the thinking level, the models it
/// may switch to): what the view's header and working bar show.
fn transcript(p: &Value, home: &Path, root: &Path) -> Result<Value, String> {
    let agent = agent_dir(p, home);
    let tab = p["tab"].as_str().filter(|t| is_id(t));
    let file = match (tab, p["id"].as_str().filter(|i| is_id(i))) {
        (Some(tab), _) => tab_file(root, &agent, tab),
        (None, Some(id)) => find(&agent, id),
        (None, None) => None,
    };
    let rep = tab.map(|t| report_path(root, t));
    let mut from = p["from"].as_u64().unwrap_or(0);
    // `wait` (ms): held until the file grows past `from` or the bridge says something new (checked every 40 ms)
    let wait = Duration::from_millis(p["wait"].as_u64().unwrap_or(0).min(5000));
    if from > 0 && !wait.is_zero() {
        let until = std::time::Instant::now() + wait;
        let said = rep.as_deref().map_or(0, modified);
        let len = |f: &Option<PathBuf>| f.as_deref().and_then(|f| std::fs::metadata(f).ok()).map_or(0, |m| m.len());
        while len(&file) <= from && rep.as_deref().map_or(0, modified) == said && std::time::Instant::now() < until {
            std::thread::sleep(Duration::from_millis(40));
        }
    }
    let mut out = match &file {
        Some(file) => {
            let length = std::fs::metadata(file).map(|m| m.len()).unwrap_or(0);
            let tail = p["tail"].as_u64().unwrap_or(0);
            let skipped = if from == 0 && tail > 0 && length > tail { length - tail } else { 0 };
            if skipped > 0 {
                from = skipped;
            }
            let mut out = piece(file, from).map_err(|e| format!("{}: {e}", file.display()))?;
            // a tail that began mid-line: whole lines from the next one (`piece` restarts at 0 otherwise)
            if skipped > 0 && out["restart"] == true {
                out = piece(file, next_line(file, skipped)).map_err(|e| format!("{}: {e}", file.display()))?;
                out["restart"] = json!(false);
            }
            out["id"] = json!(omp::id_of(file).unwrap_or_default());
            out["length"] = json!(length);
            out["skipped"] = json!(skipped);
            out["modified"] = json!(modified(file));
            out
        }
        // the tab's omp has not started its session yet
        None => json!({ "id": "", "size": 0, "length": 0, "skipped": 0, "restart": false, "more": false, "entries": [] }),
    };
    if let Some(tab) = tab {
        let r = report(root, tab);
        if bridge_alive(&r) {
            out["live"] = r["live"].clone();
            if let Some(m) = r["model"].as_str().filter(|m| !m.is_empty()) {
                out["model"] = json!(match r["thinking"].as_str().filter(|t| !t.is_empty()) { Some(t) => format!("{m} · {t}"), None => m.to_string() });
            }
            if let Some(c) = r["cost"].as_f64() { out["cost"] = json!(c); }
            if let Some(t) = r["title"].as_str().filter(|t| !t.is_empty()) { out["title"] = json!(t); }
            let (used, window) = (r["context"]["tokens"].as_f64().unwrap_or(0.0), r["context"]["window"].as_f64().unwrap_or(0.0));
            if window > 0.0 { out["context"] = json!((used / window).min(1.0)); }
            out["omp"] = json!({ "bridge": true, "model": r["model"], "thinking": r["thinking"], "levels": r["levels"], "models": r["models"] });
        } else {
            out["omp"] = json!({ "bridge": false });
        }
    }
    Ok(out)
}

/// The offset just after the first line end at or past `at`.
fn next_line(file: &Path, at: u64) -> u64 {
    use std::io::{Read, Seek, SeekFrom};
    let Ok(mut f) = std::fs::File::open(file) else { return at };
    if f.seek(SeekFrom::Start(at)).is_err() {
        return at;
    }
    let mut buf = vec![0u8; 1 << 20];
    let n = f.read(&mut buf).unwrap_or(0);
    buf[..n].iter().position(|&b| b == b'\n').map_or(at, |i| at + i as u64 + 1)
}

/// `control { tab, cmd, text?, value? }` → a command for the bridge in the tab's omp (`prompt`, `model`, `thinking`,
/// `compact`, `abort`), appended to `<tab>.ctl`; refused when no bridge runs there (an omp started without it).
fn control(p: &Value, root: &Path) -> Result<Value, String> {
    let tab = p["tab"].as_str().filter(|t| is_id(t)).ok_or("no tab")?;
    let cmd = p["cmd"].as_str().unwrap_or_default();
    if !matches!(cmd, "prompt" | "model" | "thinking" | "compact" | "abort") {
        return Err(format!("unknown command {cmd:?}"));
    }
    if !bridge_alive(&report(root, tab)) {
        return Ok(json!({ "ok": false, "why": "omp in this tab runs without Atlas's bridge" }));
    }
    let line = json!({ "cmd": cmd, "text": p["text"], "value": p["value"] }).to_string();
    let path = report_path(root, tab).with_extension("ctl");
    let mut f = std::fs::OpenOptions::new().create(true).append(true).open(&path).map_err(|e| format!("{}: {e}", path.display()))?;
    writeln!(f, "{line}").map_err(|e| e.to_string())?;
    Ok(json!({ "ok": true }))
}

fn main() {
    let home = std::env::var_os("HOME").or_else(|| std::env::var_os("USERPROFILE")).map(PathBuf::from).unwrap_or_default();
    let root = PathBuf::from(std::env::var_os("ATLAS_ROOT").unwrap_or_else(|| ".".into()));
    let mut methods = SharedMethods::new();
    let (h, r) = (home.clone(), root.clone());
    methods.add("transcript", move |p| transcript(&p, &h, &r).map_err(err));
    let (h, r) = (home.clone(), root.clone());
    methods.add("conversations", move |p| Ok(json!({ "list": conversations(&agent_dir(&p, &h), &r) })));
    let r = root.clone();
    methods.add("control", move |p| control(&p, &r).map_err(err));
    let spend = Arc::new(Mutex::new(Spend::default()));
    let (s2, h2) = (spend.clone(), home.clone());
    methods.add("spend", move |p| {
        let days = p["days"].as_u64().unwrap_or(31).clamp(1, 400);
        let mut s = spend.lock().unwrap_or_else(|e| e.into_inner());
        Ok(s.look(&agent_dir(&p, &home), days))
    });
    methods.add("spend_report", move |p| {
        let days = p["days"].as_u64().unwrap_or(30).clamp(30, 400);
        let mut s = s2.lock().unwrap_or_else(|e| e.into_inner());
        Ok(spend_report(&s.look(&agent_dir(&p, &h2), days)))
    });
    atlas_plugin::serve_threads(methods);
}

/// The `spend` tool's answer: today (since midnight UTC), the last 7 and 30 days, and by model, in USD.
fn spend_report(v: &Value) -> Value {
    let now = omp::now_ms() / 3_600_000;
    let midnight = now - now % 24;
    let sum = |from: u64| -> f64 { v["hours"].as_array().into_iter().flatten().filter(|h| h[0].as_u64().unwrap_or(0) >= from).filter_map(|h| h[1].as_f64()).sum() };
    let round = |x: f64| (x * 10_000.0).round() / 10_000.0;
    let models: Vec<Value> = v["models"].as_array().into_iter().flatten().map(|m| json!({ "model": m[0], "usd": round(m[1].as_f64().unwrap_or(0.0)) })).collect();
    json!({ "today_utc": round(sum(midnight)), "last_7_days": round(sum(now.saturating_sub(7 * 24))), "last_30_days": round(sum(now.saturating_sub(30 * 24))), "by_model": models })
}
