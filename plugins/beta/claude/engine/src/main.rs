//! The Claude plugin's helper (plugin.toml `[helper]`): `conversations` / `transcript` (this vault's Claude Code
//! conversations, read for the rendered view: transcript.rs), `usage` (the plan's limits of the account Atlas's Claude runs
//! as, or of every account), `commands` and `account_folders` (the settings' suggestions). The access token is read
//! from the credentials file at each look and only sent to the usage endpoint, through the core's fetch. Answers are
//! kept 90 s per account (the bar asks every couple of minutes, an agent may ask too); the session hooks' fresh copy
//! is used first, and on a failure the last numbers known are shown with their age.
use atlas_plugin::{Atlas, Methods};
use claude::{accounts, email_of, hooks_cache, in_use, shape, tilde, token, URL};
use serde_json::{json, Value};
use std::collections::HashMap;
use std::path::{Path, PathBuf};
use std::time::{Duration, SystemTime};

const TTL: Duration = Duration::from_secs(90);

fn age(t: SystemTime) -> Duration {
    SystemTime::now().duration_since(t).unwrap_or_default()
}

/// The hooks' copy of this account's answer when younger than `fresh` → (data, its time).
fn shared(credentials: &Path, fresh: Duration) -> Option<(Value, SystemTime)> {
    let f = hooks_cache(&std::env::temp_dir(), credentials);
    let at = std::fs::metadata(&f).ok()?.modified().ok()?;
    if age(at) >= fresh {
        return None;
    }
    let v: Value = serde_json::from_str(&std::fs::read_to_string(&f).ok()?).ok()?;
    v.get("raw").filter(|r| r.is_object()).map(|r| (r.clone(), at))
}

fn ask(atlas: &Atlas, credentials: &Path) -> Result<Value, String> {
    let tok = token(&std::fs::read_to_string(credentials).map_err(|e| e.to_string())?).ok_or("not signed in (no access token)")?;
    let req = json!({ "url": URL, "headers": { "Authorization": format!("Bearer {tok}"), "anthropic-beta": "oauth-2025-04-20", "Accept": "application/json" }, "timeout_secs": 10 });
    let r = atlas.post("/api/plugins/claude/fetch", &req).map_err(|e| e.why)?;
    if r["ok"] != true {
        return Err(format!("the usage endpoint answered {}", r["status"]));
    }
    serde_json::from_str(r["text"].as_str().unwrap_or_default()).map_err(|e| e.to_string())
}

struct Usage {
    atlas: Atlas,
    home: PathBuf,
    root: PathBuf,
    /// credentials → (when, answer)
    cache: HashMap<PathBuf, (SystemTime, Value)>,
    /// credentials → (when, the last answer read): shown, dated, when a look fails
    good: HashMap<PathBuf, (SystemTime, Value)>,
}

impl Usage {
    /// One account's answer: the hooks' fresh copy, else asked; on a failure the last known, else the reason.
    fn look(&mut self, credentials: &Path, name: &str, folder: &str) -> Value {
        let got = shared(credentials, TTL).map(Ok).unwrap_or_else(|| ask(&self.atlas, credentials).map(|d| (d, SystemTime::now())));
        match got {
            Ok((data, at)) => {
                let s = shape(name, folder, &data);
                self.good.insert(credentials.to_path_buf(), (at, s.clone()));
                s
            }
            Err(why) => {
                let late = shared(credentials, Duration::from_secs(6 * 3600)).map(|(d, at)| (at, shape(name, folder, &d)));
                let last = [self.good.get(credentials).cloned(), late].into_iter().flatten().max_by_key(|(at, _)| *at);
                match last {
                    Some((at, mut s)) => {
                        s["stale"] = json!(age(at).as_secs() / 60);
                        s
                    }
                    None => json!({ "name": name, "folder": folder, "limits": [], "credits": false, "error": why }),
                }
            }
        }
    }

    fn usage(&mut self, p: &Value) -> Value {
        let config = std::fs::read_to_string(self.root.join(".atlas/config.toml")).unwrap_or_default();
        let config_dir = std::env::var_os("CLAUDE_CONFIG_DIR").map(PathBuf::from);
        let current = in_use(p["settings"]["account"].as_str().unwrap_or_default(), &config, config_dir.as_deref(), &self.home);
        let real = |c: &Path| c.parent().map(|d| std::fs::canonicalize(d).unwrap_or_else(|_| d.to_path_buf()));
        let mut found = accounts(&self.home, config_dir.as_deref());
        if p["all"] != true {
            // the other accounts are optional (claude-switch may not be there): the current one is asked even unlisted
            found.retain(|a| real(&a.credentials).as_deref() == Some(current.as_path()));
            if found.is_empty() {
                let name = if current == std::fs::canonicalize(self.home.join(".claude")).unwrap_or_default() { "default".into() } else { current.file_name().map(|n| n.to_string_lossy().into_owned()).unwrap_or_default() };
                found.push(claude::Account { name, credentials: current.join(".credentials.json") });
            }
        }
        let mut out = Vec::new();
        for a in found {
            let name = email_of(&a.credentials).unwrap_or_else(|| a.name.clone());
            let is_current = real(&a.credentials).as_deref() == Some(current.as_path());
            if !a.credentials.is_file() {
                out.push(json!({ "name": name, "folder": a.name, "limits": [], "credits": false, "current": true, "error": format!("not signed in (no {})", a.credentials.display()) }));
                continue;
            }
            let answer = match self.cache.get(&a.credentials) {
                Some((at, v)) if age(*at) < TTL => v.clone(),
                _ => {
                    let v = self.look(&a.credentials, &name, &a.name);
                    // a failure is asked again in a minute, not after the whole TTL
                    let at = if v.get("error").is_some() || v.get("stale").is_some() { SystemTime::now() - TTL + Duration::from_secs(60) } else { SystemTime::now() };
                    self.cache.insert(a.credentials.clone(), (at, v.clone()));
                    v
                }
            };
            let mut answer = answer;
            answer["current"] = json!(is_current);
            out.push(answer);
        }
        json!({ "accounts": out })
    }
}

/// Every `claude` on PATH (one per real file) with its version, a wrapper script said as such, and
/// `claude-acc run <account>` per account when the switcher sits beside one.
fn commands(home: &Path) -> Value {
    let mut found: Vec<PathBuf> = Vec::new();
    for d in std::env::split_paths(&std::env::var_os("PATH").unwrap_or_default()) {
        let c = d.join("claude");
        if c.is_file() && !found.iter().any(|f| std::fs::canonicalize(f).ok() == std::fs::canonicalize(&c).ok()) {
            found.push(c);
        }
    }
    let version = |c: &PathBuf| -> Option<String> {
        if std::fs::read(c).ok().is_some_and(|b| b.starts_with(b"#!")) {
            return Some("wrapper script".into());
        }
        let out = std::process::Command::new(c).arg("--version").output().ok()?;
        String::from_utf8_lossy(&out.stdout).lines().next().map(|l| l.trim().to_string()).filter(|l| !l.is_empty())
    };
    // `--version` takes a few hundred ms each: asked side by side
    let versions: Vec<Option<String>> = std::thread::scope(|s| {
        let hs: Vec<_> = found.iter().map(|c| s.spawn(move || version(c))).collect();
        hs.into_iter().map(|h| h.join().ok().flatten()).collect()
    });
    let mut out = vec![json!({ "value": "claude", "label": "claude — first on PATH" })];
    for (c, v) in found.iter().zip(versions) {
        let t = tilde(c, home);
        out.push(json!({ "value": t, "label": match v { Some(v) => format!("{t} — {v}"), None => t.clone() } }));
    }
    if let Some(acc) = found.iter().map(|c| c.with_file_name("claude-acc")).find(|a| a.is_file()) {
        let listed = std::process::Command::new(&acc).arg("list").output().map(|o| String::from_utf8_lossy(&o.stdout).into_owned()).unwrap_or_default();
        // lines like "    personal": the header and "~/.claude/ (standard)" left out
        for name in listed.lines().skip(1).map(str::trim).filter(|n| !n.is_empty() && !n.contains('/') && !n.contains(' ')) {
            out.push(json!({ "value": format!("claude-acc run {name}"), "label": format!("claude-acc run {name} — account {name}") }));
        }
    }
    Value::Array(out)
}

/// The configuration folders holding credentials, each with its address; empty = Claude Code's own ~/.claude.
fn account_folders(home: &Path) -> Value {
    let default = std::fs::canonicalize(home.join(".claude")).ok();
    let mut out = vec![json!({ "value": "", "label": "Default (~/.claude)" })];
    for a in accounts(home, std::env::var_os("CLAUDE_CONFIG_DIR").map(PathBuf::from).as_deref()) {
        let folder = a.credentials.parent().unwrap_or(Path::new("")).to_path_buf();
        if std::fs::canonicalize(&folder).ok() == default {
            continue;
        }
        let label = match email_of(&a.credentials) { Some(m) => format!("{} — {m}", a.name), None => a.name.clone() };
        out.push(json!({ "value": tilde(&folder, home), "label": label }));
    }
    Value::Array(out)
}

/// Where this vault's Claude conversations are: the account Atlas's Claude runs as, the vault's folder in it.
fn vault_conversations(p: &Value, home: &Path, root: &Path) -> PathBuf {
    let config = std::fs::read_to_string(root.join(".atlas/config.toml")).unwrap_or_default();
    let config_dir = std::env::var_os("CLAUDE_CONFIG_DIR").map(PathBuf::from);
    let account = in_use(p["settings"]["account"].as_str().unwrap_or_default(), &config, config_dir.as_deref(), home);
    let root = std::fs::canonicalize(root).unwrap_or_else(|_| root.to_path_buf());
    claude::transcript::project_dir(&account, &root)
}

/// `slash_commands {}` → the custom commands Claude Code offers after `/` here: the account's (`<account>/commands`) and
/// the vault's (`.claude/commands`), each `{ name, hint }` — a sub-folder makes `folder:name`, the hint is the file's
/// `description:` or its first line.
fn slash_commands(p: &Value, home: &Path, root: &Path) -> Value {
    let config = std::fs::read_to_string(root.join(".atlas/config.toml")).unwrap_or_default();
    let config_dir = std::env::var_os("CLAUDE_CONFIG_DIR").map(PathBuf::from);
    let account = in_use(p["settings"]["account"].as_str().unwrap_or_default(), &config, config_dir.as_deref(), home);
    let mut out: Vec<Value> = Vec::new();
    for dir in [root.join(".claude/commands"), account.join("commands")] {
        let mut stack = vec![(dir.clone(), String::new())];
        while let Some((d, prefix)) = stack.pop() {
            for e in std::fs::read_dir(&d).into_iter().flatten().flatten() {
                let path = e.path();
                let name = e.file_name().to_string_lossy().into_owned();
                if path.is_dir() && prefix.matches(':').count() < 3 {
                    stack.push((path, format!("{prefix}{name}:")));
                } else if let Some(stem) = name.strip_suffix(".md") {
                    let text = std::fs::read_to_string(&path).unwrap_or_default();
                    let hint = text.lines().find_map(|l| l.strip_prefix("description:")).map(|d| d.trim().trim_matches('"').to_string())
                        .or_else(|| text.lines().map(str::trim).find(|l| !l.is_empty() && *l != "---").map(str::to_string))
                        .unwrap_or_default();
                    let name = format!("{prefix}{stem}");
                    if !out.iter().any(|c| c["name"] == name.as_str()) {
                        out.push(json!({ "name": name, "hint": hint.chars().take(80).collect::<String>() }));
                    }
                }
            }
        }
    }
    Value::Array(out)
}

/// `conversations {}` → `{ folder, list: [{ id, modified, size, title }] }`, newest first (the view's picker).
fn conversations(p: &Value, home: &Path, root: &Path, titles: &mut claude::transcript::Titles) -> Value {
    let dir = vault_conversations(p, home, root);
    json!({ "folder": tilde(&dir, home), "list": claude::transcript::conversations(&dir, 40, titles) })
}

/// `transcript { id | tab, from, tail? }` → the conversation's messages from byte `from` (transcript.rs `piece`), with its
/// `id`: a conversation named, or the one an Atlas tab (its session id) holds now. Not written yet: no entries.
fn transcript(p: &Value, home: &Path, root: &Path) -> Result<Value, String> {
    let id = match p["tab"].as_str() {
        Some(tab) => claude::transcript::tab_conversation(root, tab),
        None => p["id"].as_str().filter(|id| claude::transcript::is_id(id)).map(str::to_string),
    }
    .ok_or("no conversation id")?;
    let file = vault_conversations(p, home, root).join(format!("{id}.jsonl"));
    if !file.is_file() {
        return Ok(json!({ "id": id, "size": 0, "restart": false, "more": false, "entries": [] }));
    }
    // `tail`: a first read (from 0) of a long conversation starts that many bytes before its end (`skipped` says where)
    let length = std::fs::metadata(&file).map(|m| m.len()).unwrap_or(0);
    let mut from = p["from"].as_u64().unwrap_or(0);
    let tail = p["tail"].as_u64().unwrap_or(0);
    let skipped = if from == 0 && tail > 0 && length > tail { length - tail } else { 0 };
    if skipped > 0 {
        from = skipped;
    }
    // `wait` (ms): a long poll — held until the file grows past `from`, checked every 40 ms, so a new line reaches the
    // view at once instead of at its next look (a later read, never the first: that one answers at once)
    let wait = Duration::from_millis(p["wait"].as_u64().unwrap_or(0).min(5000));
    if from > 0 && !wait.is_zero() {
        let until = std::time::Instant::now() + wait;
        while std::fs::metadata(&file).map(|m| m.len()).unwrap_or(0) <= from && std::time::Instant::now() < until {
            std::thread::sleep(Duration::from_millis(40));
        }
    }
    let length = std::fs::metadata(&file).map(|m| m.len()).unwrap_or(length);
    let mut piece = claude::transcript::piece(&file, from).map_err(|e| format!("{}: {e}", file.display()))?;
    // the working bar: the newer of the transcript's word and Claude Code's own hooks (plugin.toml `session_report`)
    let hook = p["tab"].as_str().filter(|t| claude::transcript::is_id(t)).and_then(|tab| {
        let f = root.join(".atlas/cache/agent-sessions").join(format!("{tab}.turn"));
        let at = std::fs::metadata(&f).and_then(|m| m.modified()).ok()?;
        Some((serde_json::from_str::<Value>(&std::fs::read_to_string(&f).ok()?).ok()?, at))
    });
    if let Some(t) = claude::transcript::turn_now(&file, &id, hook) {
        piece["turn"] = json!(t);
    }
    piece["id"] = json!(id);
    piece["length"] = json!(length);
    piece["skipped"] = json!(skipped);
    // when the file was last written (ms): a first read of a turn left open long ago is not taken as working
    piece["modified"] = json!(std::fs::metadata(&file).and_then(|m| m.modified()).ok().and_then(|t| t.duration_since(std::time::UNIX_EPOCH).ok()).map_or(0, |d| d.as_millis() as u64));
    Ok(piece)
}

fn main() {
    let home = std::env::var_os("HOME").or_else(|| std::env::var_os("USERPROFILE")).map(PathBuf::from).unwrap_or_default();
    let root = PathBuf::from(std::env::var_os("ATLAS_ROOT").unwrap_or_else(|| ".".into()));
    let mut usage = Usage { atlas: Atlas::new(), home: home.clone(), root: root.clone(), cache: HashMap::new(), good: HashMap::new() };
    let mut methods = Methods::new();
    methods.add("usage", move |p| Ok(usage.usage(&p)));
    let h = home.clone();
    methods.add("commands", move |_| Ok(commands(&h)));
    let (h, r) = (home.clone(), root.clone());
    let mut titles = claude::transcript::Titles::new();
    methods.add("conversations", move |p| Ok(conversations(&p, &h, &r, &mut titles)));
    let (h, r) = (home.clone(), root.clone());
    methods.add("transcript", move |p| transcript(&p, &h, &r).map_err(|why| atlas_plugin::Error { status: None, why }));
    let (h, r) = (home.clone(), root.clone());
    methods.add("slash_commands", move |p| Ok(slash_commands(&p, &h, &r)));
    methods.add("account_folders", move |_| Ok(account_folders(&home)));
    atlas_plugin::serve(methods);
}
