//! The Codex plugin's helper (plugin.toml `[helper]`): `transcript` (a tab's Codex conversation read for the rendered
//! view, lib.rs), `conversations` (this vault's, newest first) and `limits` (the plan's limits as Codex last reported
//! them). Each call runs in a thread of its own (`serve_threads`): a view's long poll holds up no other call.
use atlas_plugin::SharedMethods;
use codex::{iso_ms, limits, meta, piece, rollouts, tab_rollout};
use serde_json::{json, Value};
use std::path::{Path, PathBuf};
use std::time::Duration;

/// Codex's home: the plugin's `account` setting (CODEX_HOME), else `$CODEX_HOME`, else `~/.codex`.
fn codex_home(p: &Value, home: &Path) -> PathBuf {
    let set = p["settings"]["account"].as_str().map(str::trim).filter(|s| !s.is_empty()).map(str::to_string);
    let raw = set.or_else(|| std::env::var("CODEX_HOME").ok().filter(|s| !s.is_empty()));
    match raw {
        Some(s) if s == "~" => home.to_path_buf(),
        Some(s) => s.strip_prefix("~/").map_or_else(|| PathBuf::from(&s), |rest| home.join(rest)),
        None => home.join(".codex"),
    }
}

fn err(why: String) -> atlas_plugin::Error {
    atlas_plugin::Error { status: None, why }
}

/// `transcript { tab, started?, id?, from, tail?, wait? }` → a piece of the conversation (lib.rs `piece`) with its `id`.
fn transcript(p: &Value, home: &Path, root: &Path) -> Result<Value, String> {
    let codex = codex_home(p, home);
    let file = match (p["tab"].as_str().filter(|t| !t.is_empty()), p["id"].as_str()) {
        (Some(tab), _) => tab_rollout(root, &codex, tab, p["started"].as_u64().unwrap_or(0)),
        (None, Some(id)) => rollouts(&codex).into_iter().map(|(_, f)| f).find(|f| codex::id_of(f).as_deref() == Some(id)),
        (None, None) => None,
    };
    let Some(file) = file else {
        // the tab's Codex has not written its session yet (it does on the first message)
        return Ok(json!({ "id": "", "size": 0, "length": 0, "skipped": 0, "restart": false, "more": false, "entries": [] }));
    };
    let mut from = p["from"].as_u64().unwrap_or(0);
    // `wait` (ms): held until the file grows past `from` (checked every 40 ms), so a new line shows at once
    let wait = Duration::from_millis(p["wait"].as_u64().unwrap_or(0).min(5000));
    if from > 0 && !wait.is_zero() {
        let until = std::time::Instant::now() + wait;
        while std::fs::metadata(&file).map(|m| m.len()).unwrap_or(0) <= from && std::time::Instant::now() < until {
            std::thread::sleep(Duration::from_millis(40));
        }
    }
    let length = std::fs::metadata(&file).map(|m| m.len()).unwrap_or(0);
    let tail = p["tail"].as_u64().unwrap_or(0);
    let skipped = if from == 0 && tail > 0 && length > tail { length - tail } else { 0 };
    if skipped > 0 {
        from = skipped;
    }
    let mut out = piece(&file, from).map_err(|e| format!("{}: {e}", file.display()))?;
    out["id"] = json!(codex::id_of(&file).unwrap_or_default());
    out["length"] = json!(length);
    out["skipped"] = json!(skipped);
    // when the file was last written (ms): a first read of a turn left open long ago is not taken as working
    out["modified"] = json!(std::fs::metadata(&file).and_then(|m| m.modified()).ok().and_then(|t| t.duration_since(std::time::UNIX_EPOCH).ok()).map_or(0, |d| d.as_millis() as u64));
    Ok(out)
}

/// `conversations {}` → `{ list: [{ id, modified, title }] }`: this vault's Codex sessions, newest first.
fn conversations(p: &Value, home: &Path, root: &Path) -> Value {
    let root = std::fs::canonicalize(root).unwrap_or_else(|_| root.to_path_buf());
    let list: Vec<Value> = rollouts(&codex_home(p, home))
        .into_iter()
        .filter_map(|(ms, f)| {
            let m = meta(&f)?;
            let cwd = std::fs::canonicalize(m["cwd"].as_str()?).ok()?;
            (cwd == root).then(|| json!({ "id": codex::id_of(&f), "modified": ms, "started": m["timestamp"].as_str().and_then(iso_ms) }))
        })
        .take(40)
        .collect();
    json!({ "list": list })
}

fn main() {
    let home = std::env::var_os("HOME").or_else(|| std::env::var_os("USERPROFILE")).map(PathBuf::from).unwrap_or_default();
    let root = PathBuf::from(std::env::var_os("ATLAS_ROOT").unwrap_or_else(|| ".".into()));
    let mut methods = SharedMethods::new();
    let (h, r) = (home.clone(), root.clone());
    methods.add("transcript", move |p| transcript(&p, &h, &r).map_err(err));
    let (h, r) = (home.clone(), root.clone());
    methods.add("conversations", move |p| Ok(conversations(&p, &h, &r)));
    methods.add("limits", move |p| Ok(limits(&codex_home(&p, &home))));
    atlas_plugin::serve_threads(methods);
}
