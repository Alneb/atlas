//! omp's conversations, read for the plugin's rendered view (the shared agent chat, ui/src/lib/agent-chat). omp keeps
//! each session as `<agent dir>/sessions/<folder>/<time>_<uuid>.jsonl`, one JSON object per line: a `session` header
//! (its id, the folder it ran in), `title` / `title_change`, `model_change`, `message` (the person's, the assistant's
//! with its usage and cost, a tool's result), `compaction` (with its summary), `model_usage` (side requests: titles,
//! auto-thinking) and `custom` bookkeeping. Everything is read by shape, so a field omp adds later is ignored rather
//! than breaking the view.
//!
//! The tab's live state comes from the plugin's bridge inside omp (extension/atlas.ts), which rewrites the tab's report
//! (`.atlas/cache/agent-sessions/<tab>.json`) as omp works and reads commands from `<tab>.ctl`.
use serde_json::{json, Value};
use std::collections::HashMap;
use std::io::{Read, Seek, SeekFrom};
use std::path::{Path, PathBuf};

/// The most read at once: a long conversation arrives in a few pieces, the newest last.
pub const PIECE: u64 = 4 << 20;
/// A tool's answer is cut to this many characters.
const RESULT_CHARS: usize = 4000;
/// A tool call's strings, as long as the view shows them.
const INPUT_CHARS: usize = 6000;

/// Is `id` a session id (a UUID, omp's are v7), never a path.
pub fn is_id(id: &str) -> bool {
    let parts: Vec<&str> = id.split('-').collect();
    parts.iter().map(|p| p.len()).eq([8, 4, 4, 4, 12]) && parts.iter().all(|p| p.chars().all(|c| c.is_ascii_hexdigit()))
}

fn modified_ms(m: &std::fs::Metadata) -> u64 {
    m.modified().ok().and_then(|t| t.duration_since(std::time::UNIX_EPOCH).ok()).map_or(0, |d| d.as_millis() as u64)
}

/// Every session file under `<agent>/sessions/<folder>/`, with when it was last written (ms), newest first.
pub fn sessions(agent: &Path) -> Vec<(u64, PathBuf)> {
    let mut out = Vec::new();
    for dir in std::fs::read_dir(agent.join("sessions")).into_iter().flatten().flatten() {
        if !dir.path().is_dir() {
            continue;
        }
        for e in std::fs::read_dir(dir.path()).into_iter().flatten().flatten() {
            let p = e.path();
            if p.extension().is_some_and(|x| x == "jsonl") && id_of(&p).is_some() {
                let ms = e.metadata().map(|m| modified_ms(&m)).unwrap_or(0);
                out.push((ms, p));
            }
        }
    }
    out.sort_by_key(|a| std::cmp::Reverse(a.0));
    out
}

/// A session file's id, from its name as omp writes it: `<YYYY-MM-DDThh-mm-ss-mmmZ>_<uuid>.jsonl`.
pub fn id_of(file: &Path) -> Option<String> {
    let name = file.file_name()?.to_string_lossy().into_owned();
    let id = name.strip_suffix(".jsonl")?.rsplit('_').next()?.to_string();
    is_id(&id).then_some(id)
}

/// The session's header (`{"type":"session", id, cwd, timestamp, title?}`), among the first lines (a `title` line may
/// come before it).
pub fn header(file: &Path) -> Option<Value> {
    let f = std::fs::File::open(file).ok()?;
    let mut lines = std::io::BufRead::lines(std::io::BufReader::new(f));
    for _ in 0..4 {
        let line = lines.next()?.ok()?;
        if let Ok(v) = serde_json::from_str::<Value>(&line) {
            if v["type"] == "session" {
                return Some(v);
            }
        }
    }
    None
}

/// The same folder, however it is written (a symlink, a trailing slash).
fn same_dir(a: &str, b: &Path) -> bool {
    let canon = |p: &Path| std::fs::canonicalize(p).unwrap_or_else(|_| p.to_path_buf());
    !a.is_empty() && canon(Path::new(a.trim_end_matches('/'))) == canon(b)
}

/// The tab's report, as the bridge last wrote it: `{ session_id, file, pid, live, model, thinking, models, context,
/// cost, title }`; Null when there is none.
pub fn report(root: &Path, tab: &str) -> Value {
    if !is_id(tab) {
        return Value::Null;
    }
    std::fs::read_to_string(report_path(root, tab)).ok().and_then(|t| serde_json::from_str(&t).ok()).unwrap_or(Value::Null)
}

pub fn report_path(root: &Path, tab: &str) -> PathBuf {
    root.join(".atlas/cache/agent-sessions").join(format!("{tab}.json"))
}

/// Whether the omp that wrote this report still runs (Linux: its /proc entry; elsewhere: it said it was alive in the
/// last 12 hours).
pub fn bridge_alive(r: &Value) -> bool {
    let Some(pid) = r["pid"].as_u64().filter(|p| *p > 0) else { return false };
    if Path::new("/proc").is_dir() {
        return Path::new(&format!("/proc/{pid}")).exists();
    }
    let at = r["at"].as_u64().unwrap_or(0);
    now_ms().saturating_sub(at) < 12 * 3_600_000
}

pub fn now_ms() -> u64 {
    std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).map_or(0, |d| d.as_millis() as u64)
}

/// The session file a tab holds: the one its report names (the bridge writes it), else the session of the reported id.
pub fn tab_file(root: &Path, agent: &Path, tab: &str) -> Option<PathBuf> {
    let r = report(root, tab);
    if let Some(f) = r["file"].as_str().filter(|f| !f.is_empty()).map(PathBuf::from) {
        if f.is_file() {
            return Some(f);
        }
    }
    let id = r["session_id"].as_str().filter(|i| is_id(i))?;
    find(agent, id)
}

/// The session file of `id`.
pub fn find(agent: &Path, id: &str) -> Option<PathBuf> {
    sessions(agent).into_iter().map(|(_, f)| f).find(|f| id_of(f).as_deref() == Some(id))
}

/// This vault's sessions, newest first: `[{ id, modified, title }]`.
pub fn conversations(agent: &Path, root: &Path) -> Vec<Value> {
    sessions(agent)
        .into_iter()
        .filter_map(|(ms, f)| {
            let h = header(&f)?;
            same_dir(h["cwd"].as_str().unwrap_or_default(), root).then(|| json!({ "id": id_of(&f), "modified": ms, "title": h["title"] }))
        })
        .take(40)
        .collect()
}

/// `2025-10-01T12:34:56.789Z` as ms since 1970 (UTC; what omp writes), without a date library.
pub fn iso_ms(s: &str) -> Option<u64> {
    let (date, time) = s.split_once('T')?;
    let mut d = date.split('-').map(|x| x.parse::<i64>());
    let (y, mo, da) = (d.next()?.ok()?, d.next()?.ok()?, d.next()?.ok()?);
    let time = time.trim_end_matches('Z');
    let time = time.split('+').next()?;
    let mut t = time.split(':');
    let (h, mi) = (t.next()?.parse::<i64>().ok()?, t.next()?.parse::<i64>().ok()?);
    let sec: f64 = t.next().unwrap_or("0").parse().ok()?;
    // days from 1970-01-01 (Howard Hinnant's civil algorithm)
    let y2 = if mo <= 2 { y - 1 } else { y };
    let era = y2.div_euclid(400);
    let yoe = y2 - era * 400;
    let doy = (153 * (mo + if mo > 2 { -3 } else { 9 }) + 2) / 5 + da - 1;
    let doe = yoe * 365 + yoe / 4 - yoe / 100 + doy;
    let days = era * 146_097 + doe - 719_468;
    let ms = ((days * 86_400 + h * 3600 + mi * 60) as f64 + sec) * 1000.0;
    (ms >= 0.0).then_some(ms as u64)
}

/// A piece of session `file` from byte `from`: whole lines only, read into entries, with the model and title when this
/// piece says. omp rewrites a session in place when it compacts (a shake elides old outputs): a `from` that no longer
/// sits after a line's end, or past the end, starts again from 0 (`restart`).
pub fn piece(file: &Path, from: u64) -> std::io::Result<Value> {
    let mut f = std::fs::File::open(file)?;
    let len = f.metadata()?.len();
    let mut restart = len < from;
    if !restart && from > 0 {
        let mut b = [0u8; 1];
        f.seek(SeekFrom::Start(from - 1))?;
        restart = f.read(&mut b)? != 1 || b[0] != b'\n';
    }
    let start = if restart { 0 } else { from };
    f.seek(SeekFrom::Start(start))?;
    let mut buf = Vec::new();
    let read = (&mut f).take(PIECE.min(len - start)).read_to_end(&mut buf)? as u64;
    let end = buf.iter().rposition(|&b| b == b'\n').map_or(0, |i| i + 1);
    buf.truncate(end);
    let size = start + end as u64;
    let mut entries = Vec::new();
    let (mut model, mut title) = (Value::Null, Value::Null);
    for line in String::from_utf8_lossy(&buf).lines() {
        let Ok(v) = serde_json::from_str::<Value>(line) else { continue };
        match v["type"].as_str().unwrap_or_default() {
            "model_change" => if let Some(m) = v["model"].as_str() { model = json!(m) },
            "title" | "title_change" => if let Some(t) = v["title"].as_str() { title = json!(t) },
            "session" => if let Some(t) = v["title"].as_str() { title = json!(t) },
            "message" if v["message"]["role"] == "assistant" => {
                if let (Some(p), Some(m)) = (v["message"]["provider"].as_str(), v["message"]["model"].as_str()) {
                    model = json!(format!("{p}/{m}"));
                }
            }
            _ => {}
        }
        if let Some(e) = entry(&v) {
            entries.push(e);
        }
    }
    let mut out = json!({ "size": size, "restart": restart, "more": read == PIECE && size < len, "entries": entries });
    if !model.is_null() { out["model"] = model; }
    if !title.is_null() { out["title"] = title; }
    Ok(out)
}

fn cut(s: &str, n: usize) -> String {
    if s.chars().count() > n { format!("{}\n…", s.chars().take(n).collect::<String>()) } else { s.to_string() }
}

/// Every string of a tool's input cut to [`INPUT_CHARS`], the shape kept; omp's own `i` (the intent, shown apart) and
/// unset options (null) left out.
fn trimmed(v: &Value) -> Value {
    match v {
        Value::String(s) => json!(cut(s, INPUT_CHARS)),
        Value::Array(a) => Value::Array(a.iter().take(200).map(trimmed).collect()),
        Value::Object(o) => Value::Object(o.iter().filter(|(k, x)| k.as_str() != "i" && !x.is_null()).map(|(k, x)| (k.clone(), trimmed(x))).collect()),
        x => x.clone(),
    }
}

/// A tool call in one line: its command, file, pattern or query — the first of those it has.
fn what(input: &Value) -> String {
    let line = ["command", "cmd", "path", "file_path", "pattern", "query", "url", "description", "prompt"]
        .iter()
        .find_map(|k| match &input[*k] {
            Value::String(s) => Some(s.clone()),
            Value::Array(a) => Some(a.iter().filter_map(Value::as_str).collect::<Vec<_>>().join(" ")),
            _ => None,
        })
        .unwrap_or_default();
    let line = line.lines().next().unwrap_or_default().to_string();
    if line.chars().count() > 160 { format!("{}…", line.chars().take(160).collect::<String>()) } else { line }
}

/// The text parts of a message's content (a string, or parts: text, an image as "[image]").
fn content_text(c: &Value) -> String {
    match c {
        Value::String(s) => s.clone(),
        Value::Array(parts) => parts
            .iter()
            .filter_map(|p| match p["type"].as_str() {
                Some("text") => p["text"].as_str().map(str::to_string),
                Some("image") => Some("[image]".to_string()),
                _ => None,
            })
            .collect::<Vec<_>>()
            .join("\n\n"),
        _ => String::new(),
    }
}

/// What a request cost and read, from an assistant message's `usage`: `{ cost, input, cached, output }`.
fn usage(u: &Value) -> Option<Value> {
    let cost = u["cost"]["total"].as_f64().or(u["cost"].as_f64())?;
    Some(json!({ "cost": cost, "input": u["input"].as_u64().unwrap_or(0), "cached": u["cacheRead"].as_u64().unwrap_or(0), "output": u["output"].as_u64().unwrap_or(0) }))
}

/// One line of the session as an entry, or None for what the view does not draw.
pub fn entry(v: &Value) -> Option<Value> {
    let time = v["timestamp"].as_str().unwrap_or_default();
    let id = v["id"].as_str().unwrap_or_default();
    let one = |role: &str, block: Value| Some(json!({ "role": role, "time": time, "id": id, "blocks": [block] }));
    match v["type"].as_str()? {
        "compaction" | "branch_summary" => {
            let s = v["summary"].as_str().unwrap_or("The conversation was compacted.");
            let how = v["method"].as_str().map(|m| format!("*{m}*, {} → {} tokens\n\n", v["tokensBefore"], v["tokensAfter"])).unwrap_or_default();
            one("summary", json!({ "kind": "text", "text": format!("{how}{s}") }))
        }
        "message" => {
            let m = &v["message"];
            match m["role"].as_str()? {
                "user" => {
                    let text = content_text(&m["content"]);
                    (!text.trim().is_empty()).then_some(())?;
                    one("user", json!({ "kind": "text", "text": text }))
                }
                "assistant" => {
                    let mut blocks = Vec::new();
                    for c in m["content"].as_array().into_iter().flatten() {
                        match c["type"].as_str() {
                            Some("text") => if let Some(t) = c["text"].as_str().filter(|t| !t.trim().is_empty()) { blocks.push(json!({ "kind": "text", "text": t })) },
                            Some("thinking") => if let Some(t) = c["thinking"].as_str().filter(|t| !t.trim().is_empty()) { blocks.push(json!({ "kind": "thinking", "text": t })) },
                            Some("toolCall") => {
                                let args = &c["arguments"];
                                let note = c["intent"].as_str().or(args["i"].as_str()).unwrap_or_default();
                                blocks.push(json!({ "kind": "tool", "name": c["name"].as_str().unwrap_or("tool"), "what": what(args), "input": trimmed(args), "id": c["id"].as_str().unwrap_or_default(), "note": note }));
                            }
                            _ => {}
                        }
                    }
                    match m["stopReason"].as_str() {
                        Some("error") => blocks.push(json!({ "kind": "text", "text": format!("*Error: {}*", m["errorMessage"].as_str().unwrap_or("the request failed").lines().next().unwrap_or_default()) })),
                        Some("aborted") => blocks.push(json!({ "kind": "text", "text": "*Interrupted.*" })),
                        _ => {}
                    }
                    let mut e = json!({ "role": "assistant", "time": time, "id": id, "blocks": blocks });
                    if let Some(u) = usage(&m["usage"]) { e["usage"] = u; }
                    (!blocks_empty(&e) || e.get("usage").is_some()).then_some(e)
                }
                "toolResult" => {
                    let text = content_text(&m["content"]);
                    one("tool", json!({ "kind": "result", "text": cut(&text, RESULT_CHARS), "error": m["isError"] == true, "for": m["toolCallId"].as_str().unwrap_or_default() }))
                }
                _ => None,
            }
        }
        _ => None,
    }
}

fn blocks_empty(e: &Value) -> bool {
    e["blocks"].as_array().is_none_or(|b| b.is_empty())
}

/// One session file's spend: its byte length when last read (so a look reads only what was added, and a file that
/// shrank — rewritten by a compaction — is read again), and USD by (hour since 1970, model) over its requests.
type FileSpend = (u64, HashMap<(u64, String), f64>);

/// What omp spent, read from every session written in the last `days` days, kept per file so a look reads only what
/// was added since the last (a file that shrank — rewritten by a compaction — is read again).
#[derive(Default)]
pub struct Spend {
    files: HashMap<PathBuf, FileSpend>,
}

impl Spend {
    /// `{ hours: [[hour since 1970, USD]], models: [[model, USD]] }` over the last `days` days: the page sums the hours
    /// into its own days (local time). Every request counts: the assistant's (its `usage.cost.total`) and omp's side
    /// requests (`model_usage`: titles, auto-thinking).
    pub fn look(&mut self, agent: &Path, days: u64) -> Value {
        let since = now_ms().saturating_sub(days * 86_400_000);
        let mut hours: HashMap<u64, f64> = HashMap::new();
        let mut models: HashMap<String, f64> = HashMap::new();
        let mut live = Vec::new();
        for (ms, file) in sessions(agent) {
            if ms < since {
                break; // newest first: the rest is older
            }
            live.push(file.clone());
            let len = std::fs::metadata(&file).map(|m| m.len()).unwrap_or(0);
            let (seen, sums) = self.files.entry(file.clone()).or_default();
            if len < *seen {
                *seen = 0;
                sums.clear();
            }
            if len > *seen {
                if let Ok(mut f) = std::fs::File::open(&file) {
                    let mut buf = Vec::new();
                    if f.seek(SeekFrom::Start(*seen)).is_ok() && (&mut f).take(len - *seen).read_to_end(&mut buf).is_ok() {
                        let end = buf.iter().rposition(|&b| b == b'\n').map_or(0, |i| i + 1);
                        for line in String::from_utf8_lossy(&buf[..end]).lines() {
                            if let Some((at, model, cost)) = spent(line) {
                                *sums.entry((at / 3_600_000, model)).or_default() += cost;
                            }
                        }
                        *seen += end as u64;
                    }
                }
            }
            for ((hour, model), cost) in sums.iter() {
                if hour * 3_600_000 >= since {
                    *hours.entry(*hour).or_default() += cost;
                    *models.entry(model.clone()).or_default() += cost;
                }
            }
        }
        self.files.retain(|f, _| live.contains(f));
        let mut hours: Vec<(u64, f64)> = hours.into_iter().collect();
        hours.sort_by_key(|h| h.0);
        let mut models: Vec<(String, f64)> = models.into_iter().collect();
        models.sort_by(|a, b| b.1.total_cmp(&a.1));
        json!({ "hours": hours, "models": models })
    }
}

/// One line's request: (when, ms; the model; USD), for a line that cost something.
fn spent(line: &str) -> Option<(u64, String, f64)> {
    if !line.contains("\"cost\"") {
        return None;
    }
    let v: Value = serde_json::from_str(line).ok()?;
    let (u, model) = match v["type"].as_str()? {
        "message" if v["message"]["role"] == "assistant" => (&v["message"]["usage"], v["message"]["model"].as_str()?.to_string()),
        "model_usage" => (&v["usage"], v["model"].as_str()?.to_string()),
        _ => return None,
    };
    let cost = u["cost"]["total"].as_f64().filter(|c| *c > 0.0)?;
    Some((iso_ms(v["timestamp"].as_str()?)?, model, cost))
}

#[cfg(test)]
mod tests {
    use super::*;

    const A: &str = "01a23241-05a9-70c6-bdee-6177089dece7";

    fn lines(cwd: &str) -> Vec<Value> {
        vec![
            json!({ "type": "title", "v": 1, "title": "Survey the layout" }),
            json!({ "type": "session", "version": 3, "id": A, "timestamp": "2026-12-01T15:37:31.817Z", "cwd": cwd }),
            json!({ "type": "model_change", "id": "m1", "timestamp": "2026-12-01T15:37:32.007Z", "model": "openrouter/deepseek/deepseek-v4.1-flash" }),
            json!({ "type": "model_usage", "id": "u0", "timestamp": "2026-12-01T15:37:49.215Z", "model": "typesafe/jev", "usage": { "cost": { "total": 0.5 } } }),
            json!({ "type": "message", "id": "a", "timestamp": "2026-12-01T15:37:49.306Z", "message": { "role": "user", "content": [{ "type": "text", "text": "Look around" }] } }),
            json!({ "type": "message", "id": "b", "timestamp": "2026-12-01T15:37:50.000Z", "message": { "role": "assistant", "provider": "openrouter", "model": "deepseek/deepseek-v4.1-flash",
                "content": [{ "type": "thinking", "thinking": "" }, { "type": "toolCall", "id": "c1", "name": "bash", "arguments": { "command": "ls", "i": "Listing the root", "async": null }, "intent": "Listing the root" }],
                "usage": { "input": 100, "output": 10, "cacheRead": 900, "cost": { "total": 0.25 } }, "stopReason": "toolUse" } }),
            json!({ "type": "message", "id": "c", "timestamp": "t", "message": { "role": "toolResult", "toolCallId": "c1", "toolName": "bash", "content": [{ "type": "text", "text": "a.md\n" }], "isError": false } }),
            json!({ "type": "message", "id": "d", "timestamp": "t", "message": { "role": "assistant", "content": [{ "type": "text", "text": "Done: $x^2$" }], "stopReason": "stop" } }),
            json!({ "type": "compaction", "id": "e", "timestamp": "t", "summary": "## Goal", "method": "shake", "tokensBefore": 300000, "tokensAfter": 40000 }),
        ]
    }

    #[test]
    fn a_session_reads_as_the_chats_entries_with_its_model_title_and_spend() {
        let t = tempfile::tempdir().unwrap();
        let (agent, vault) = (t.path().join("agent"), t.path().join("vault"));
        std::fs::create_dir_all(agent.join("sessions/-vault")).unwrap();
        std::fs::create_dir_all(&vault).unwrap();
        let file = agent.join(format!("sessions/-vault/2026-12-01T15-37-31-817Z_{A}.jsonl"));
        let text: String = lines(&vault.to_string_lossy()).iter().map(|l| format!("{l}\n")).collect();
        std::fs::write(&file, &text).unwrap();

        assert_eq!(id_of(&file).as_deref(), Some(A));
        let p = piece(&file, 0).unwrap();
        let e = p["entries"].as_array().unwrap();
        let roles: Vec<&str> = e.iter().map(|x| x["role"].as_str().unwrap()).collect();
        assert_eq!(roles, ["user", "assistant", "tool", "assistant", "summary"], "{e:?}");
        let tool = &e[1]["blocks"][0];
        assert_eq!((tool["kind"].as_str(), tool["what"].as_str(), tool["note"].as_str()), (Some("tool"), Some("ls"), Some("Listing the root")));
        assert!(tool["input"].get("i").is_none() && tool["input"].get("async").is_none(), "the intent and unset options are not the input");
        assert_eq!(e[1]["blocks"].as_array().unwrap().len(), 1, "empty thinking is not drawn");
        assert_eq!((e[1]["usage"]["cost"].as_f64(), e[1]["usage"]["cached"].as_u64()), (Some(0.25), Some(900)));
        assert_eq!((e[2]["blocks"][0]["for"].as_str(), e[2]["blocks"][0]["error"].as_bool()), (Some("c1"), Some(false)));
        assert!(e[4]["blocks"][0]["text"].as_str().unwrap().starts_with("*shake*"));
        assert_eq!((p["model"].as_str(), p["title"].as_str()), (Some("openrouter/deepseek/deepseek-v4.1-flash"), Some("Survey the layout")));

        // a from that is not after a line's end (the file was rewritten by a compaction): read again from the start
        assert_eq!(piece(&file, 5).unwrap()["restart"], true);
        assert_eq!(piece(&file, p["size"].as_u64().unwrap()).unwrap()["restart"], false);

        assert_eq!(conversations(&agent, &vault)[0]["id"], A);
        assert!(conversations(&agent, &t.path().join("other")).is_empty());

        // the spend: both requests, by hour and by model; read again only what was added
        let mut s = Spend::default();
        let now_line = json!({ "type": "model_usage", "timestamp": "2099-01-01T00:00:00.000Z", "model": "x", "usage": { "cost": { "total": 1.0 } } });
        std::fs::write(&file, format!("{text}{now_line}\n")).unwrap();
        let v = s.look(&agent, 36500);
        let total: f64 = v["hours"].as_array().unwrap().iter().map(|h| h[1].as_f64().unwrap()).sum();
        assert!((total - 1.75).abs() < 1e-9, "{v}");
        assert_eq!(v["models"][0][0], "x");
        let v2 = s.look(&agent, 36500);
        assert_eq!(v, v2, "a second look adds nothing twice");
    }

    #[test]
    fn a_tabs_session_is_the_one_its_report_names() {
        let t = tempfile::tempdir().unwrap();
        let (agent, vault) = (t.path().join("agent"), t.path().join("vault"));
        std::fs::create_dir_all(agent.join("sessions/-v")).unwrap();
        let file = agent.join(format!("sessions/-v/2026-12-01T15-37-31-817Z_{A}.jsonl"));
        std::fs::write(&file, "{}\n").unwrap();
        let tab = "9b41ad3f-16d6-454e-956a-8cbf0de58e52";
        assert_eq!(tab_file(&vault, &agent, tab), None);
        std::fs::create_dir_all(vault.join(".atlas/cache/agent-sessions")).unwrap();
        std::fs::write(report_path(&vault, tab), json!({ "session_id": A, "file": "/gone.jsonl", "pid": 0 }).to_string()).unwrap();
        assert_eq!(tab_file(&vault, &agent, tab), Some(file), "a file gone: found by the id");
        assert!(!bridge_alive(&report(&vault, tab)));
        assert!(bridge_alive(&json!({ "pid": std::process::id(), "at": now_ms() })));
    }

    #[test]
    fn times_and_ids_read_without_a_date_library() {
        assert_eq!(iso_ms("1970-01-01T00:00:01.500Z"), Some(1500));
        assert_eq!(iso_ms("2000-03-01T00:00:00Z"), Some(951_868_800_000));
        assert!(is_id(A) && !is_id("../x"));
        assert!(id_of(Path::new("/x/short.jsonl")).is_none());
    }
}
