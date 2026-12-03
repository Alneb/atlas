//! Claude Code's conversations, read for the plugin's rendered view (view.js): which ones this vault has, and one of
//! them as messages, a piece at a time. Claude Code keeps each conversation as `<account>/projects/<cwd>/<id>.jsonl`,
//! one JSON object per line, written as it goes; `<cwd>` is the folder it ran in with every other character than a
//! letter or a digit made `-`. Only what was said is kept: the person's words, Claude's text and thinking, each tool
//! asked for (its name and a short line of what) and its answer (cut); bookkeeping lines are left out.
use serde_json::{json, Value};
use std::io::{Read, Seek, SeekFrom};
use std::path::{Path, PathBuf};

/// The most read at once: a long conversation arrives in a few pieces, the newest last.
pub const PIECE: u64 = 4 << 20;
/// A tool's answer is cut to this many characters (a file read whole, a long build log).
const RESULT_CHARS: usize = 4000;
/// A picture of the person's up to this much base64 (~3 MB of image) is carried to the view; a bigger one is only said.
const IMAGE_CHARS: usize = 4_000_000;
/// A tool call's strings, as long as the view shows them (an edit's old and new text, a file written).
const INPUT_CHARS: usize = 6000;

/// The folder Claude Code keeps the conversations of a session started in `cwd`.
pub fn project_dir(account: &Path, cwd: &Path) -> PathBuf {
    let name: String = cwd.to_string_lossy().chars().map(|c| if c.is_ascii_alphanumeric() { c } else { '-' }).collect();
    account.join("projects").join(name)
}

/// Is `id` a conversation's id (a UUID), never a path.
pub fn is_id(id: &str) -> bool {
    let parts: Vec<&str> = id.split('-').collect();
    parts.iter().map(|p| p.len()).eq([8, 4, 4, 4, 12]) && parts.iter().all(|p| p.chars().all(|c| c.is_ascii_hexdigit()))
}

/// The conversation an Atlas tab holds now: the one Claude Code last reported for it (the tab's session report,
/// `<vault>/.atlas/cache/agent-sessions/<tab>.json`, written by its SessionStart hook on /clear or a resume), else the
/// tab's own id.
pub fn tab_conversation(root: &Path, tab: &str) -> Option<String> {
    if !is_id(tab) {
        return None;
    }
    let report = root.join(".atlas/cache/agent-sessions").join(format!("{tab}.json"));
    let moved = std::fs::read_to_string(report).ok().and_then(|t| serde_json::from_str::<Value>(&t).ok()).and_then(|v| v["session_id"].as_str().map(str::to_string));
    Some(moved.filter(|id| is_id(id)).unwrap_or_else(|| tab.to_string()))
}

/// Each file's title, kept while its size stays: finding one reads up to a MB, and the view asks every few seconds
/// for tens of files (the helper answers one call at a time: an uncached list held up the conversation's own reads).
pub type Titles = std::collections::HashMap<PathBuf, (u64, String)>;

/// The conversations of `dir`, newest first: id, when last written (ms), size, and a title — Claude Code's own
/// (`ai-title`), else the first thing the person said.
pub fn conversations(dir: &Path, most: usize, titles: &mut Titles) -> Vec<Value> {
    let mut found: Vec<(u64, PathBuf, u64)> = std::fs::read_dir(dir)
        .into_iter()
        .flatten()
        .flatten()
        .filter_map(|e| {
            let p = e.path();
            let id = p.file_stem()?.to_str()?.to_string();
            (p.extension()? == "jsonl" && is_id(&id)).then_some(())?;
            let m = e.metadata().ok()?;
            let ms = m.modified().ok()?.duration_since(std::time::UNIX_EPOCH).ok()?.as_millis() as u64;
            Some((ms, p, m.len()))
        })
        .collect();
    found.sort_by_key(|a| std::cmp::Reverse(a.0));
    found.truncate(most);
    found
        .into_iter()
        .map(|(ms, p, size)| {
            let id = p.file_stem().map(|s| s.to_string_lossy().into_owned()).unwrap_or_default();
            let t = match titles.get(&p) {
                Some((at, t)) if *at == size => t.clone(),
                _ => {
                    let t = title(&p);
                    titles.insert(p.clone(), (size, t.clone()));
                    t
                }
            };
            json!({ "id": id, "modified": ms, "size": size, "title": t })
        })
        .collect()
}

/// Claude Code's title for a conversation (its last `ai-title` in the first MB), else the person's first words.
fn title(file: &Path) -> String {
    let mut head = Vec::new();
    if let Ok(f) = std::fs::File::open(file) {
        let _ = f.take(1 << 20).read_to_end(&mut head);
    }
    let mut first = None;
    let mut named = None;
    for line in String::from_utf8_lossy(&head).lines() {
        let Ok(v) = serde_json::from_str::<Value>(line) else { continue };
        if v["type"] == "ai-title" {
            if let Some(t) = ["aiTitle", "title"].iter().find_map(|k| v[*k].as_str()) {
                named = Some(t.to_string());
            }
        } else if first.is_none() && said_by_person(&v) {
            first = message_text(&v["message"]["content"]).filter(|t| !t.trim().is_empty());
        }
    }
    let t = named.or(first).unwrap_or_default();
    let t = t.split_whitespace().collect::<Vec<_>>().join(" ");
    if t.chars().count() > 90 { format!("{}…", t.chars().take(90).collect::<String>()) } else { t }
}

/// A line the person typed (not a tool's answer, not a line Claude Code adds itself).
fn said_by_person(v: &Value) -> bool {
    v["type"] == "user" && v["isMeta"] != true && v["isSidechain"] != true && v["isCompactSummary"] != true && message_text(&v["message"]["content"]).is_some()
}

/// The text parts of a message's content (a string, or blocks of which the `text` ones count).
fn message_text(content: &Value) -> Option<String> {
    match content {
        Value::String(s) => Some(s.clone()),
        Value::Array(blocks) => {
            let texts: Vec<&str> = blocks.iter().filter(|b| b["type"] == "text").filter_map(|b| b["text"].as_str()).collect();
            (!texts.is_empty()).then(|| texts.join("\n\n"))
        }
        _ => None,
    }
}

/// A piece of conversation `file` from byte `from` (the `size` of the last piece): whole lines only, read into
/// entries `{ role, time, blocks: [{ kind: text|thinking|tool|result, … }] }`.
pub fn piece(file: &Path, from: u64) -> std::io::Result<Value> {
    let mut f = std::fs::File::open(file)?;
    let len = f.metadata()?.len();
    let restart = len < from; // replaced or cut: read again from the start
    let start = if restart { 0 } else { from };
    f.seek(SeekFrom::Start(start))?;
    let mut buf = Vec::new();
    let read = f.take(PIECE.min(len - start)).read_to_end(&mut buf)? as u64;
    // a line still being written is read with the next piece
    let end = buf.iter().rposition(|&b| b == b'\n').map_or(0, |i| i + 1);
    buf.truncate(end);
    let size = start + end as u64;
    let lines: Vec<Value> = String::from_utf8_lossy(&buf).lines().filter_map(|l| serde_json::from_str::<Value>(l).ok()).collect();
    let entries: Vec<Value> = lines.iter().filter_map(entry).collect();
    let mut out = json!({ "size": size, "restart": restart, "more": read == PIECE && size < len, "entries": entries });
    // the model and how full its context is, from the newest reply of Claude's in this piece (its `usage`)
    if let Some(m) = lines.iter().rev().map(|v| &v["message"]).find(|m| m["role"] == "assistant" && m["usage"].is_object() && v_main(m)) {
        out["model"] = m["model"].clone();
        if let Some(c) = context_used(&m["usage"], m["model"].as_str().unwrap_or_default()) {
            out["context"] = json!(c);
        }
    }
    // whether a turn is going, by the piece's last word on it: the person's message starts one, the `turn_duration`
    // line Claude Code writes when it ends one ends it (the view's working bar, without guessing from the screen)
    if let Some(t) = lines.iter().rev().find_map(turn_mark) {
        out["turn"] = json!(t);
    }
    // the permission mode Claude Code writes as it changes (default, acceptEdits, plan, bypassPermissions)
    if let Some(m) = lines.iter().rev().find_map(|v| if v["type"] == "permission-mode" { v["permissionMode"].as_str() } else { None }) {
        out["mode"] = json!(m);
    }
    Ok(out)
}

/// "working" for the person's own message (not a tool's answer, not Claude Code's bookkeeping) and for a reply of
/// Claude's, "idle" for the end of a turn; None for every other line.
fn turn_mark(v: &Value) -> Option<&'static str> {
    if v["type"] == "system" && v["subtype"] == "turn_duration" && v["isSidechain"] != true {
        return Some("idle");
    }
    let e = entry(v)?;
    if e["role"] == "assistant" {
        // Claude answering (a background task's notice starts no turn by itself): not an interrupted turn's placeholder
        return (v["isSidechain"] != true && v_main(&v["message"])).then_some("working");
    }
    if e["role"] != "user" {
        return None;
    }
    let said = e["blocks"][0]["text"].as_str().unwrap_or_default().trim_start();
    if said.starts_with("[Request interrupted") {
        Some("idle") // Escape: the turn is over
    } else if ["<command-name>", "<local-command", "<bash-", "<task-notification>"].iter().any(|p| said.starts_with(p)) {
        // a slash command or a `!` command typed in the terminal: no turn of Claude's; the harness's notice: a turn only
        // once Claude answers it (one left unanswered when the session ended kept the bar on)
        None
    } else {
        Some("working")
    }
}

/// Whether a turn is going now (the view's working bar), from the newer of two witnesses: the transcript's last word on
/// it (its tail, `turn_mark`) and the tab's hook file (`hook`: Claude Code's own event and when it was written; the
/// plugin's `session_report` hooks). Both are needed: an Esc writes "[Request interrupted…" and fires no Stop hook; a
/// session ended mid-turn writes no line that ends it, only its SessionEnd hook.
pub fn turn_now(file: &Path, id: &str, hook: Option<(Value, std::time::SystemTime)>) -> Option<&'static str> {
    let said = last_mark(file);
    let heard = hook.filter(|(v, _)| v["session_id"] == id).and_then(|(v, at)| {
        let ms = at.duration_since(std::time::UNIX_EPOCH).ok()?.as_millis() as i64;
        Some((hook_turn(&v)?, ms))
    });
    match (said, heard) {
        (Some((a, at)), Some((b, heard_at))) => Some(if at.is_some_and(|t| t >= heard_at) { a } else { b }),
        (Some((a, _)), None) => Some(a),
        (None, h) => h.map(|(b, _)| b),
    }
}

/// The transcript's last turn mark in its final 256 KB, with its time (ms since 1970) when the line has one.
fn last_mark(file: &Path) -> Option<(&'static str, Option<i64>)> {
    let mut f = std::fs::File::open(file).ok()?;
    let len = f.metadata().ok()?.len();
    let start = len.saturating_sub(256 * 1024);
    f.seek(SeekFrom::Start(start)).ok()?;
    let mut buf = Vec::new();
    f.read_to_end(&mut buf).ok()?;
    let text = String::from_utf8_lossy(&buf);
    // from the middle of a line: that piece is no line
    let text = if start > 0 { text.split_once('\n').map_or("", |(_, rest)| rest) } else { &text };
    text.lines().rev().filter_map(|l| serde_json::from_str::<Value>(l).ok()).find_map(|v| {
        let m = turn_mark(&v)?;
        Some((m, v["timestamp"].as_str().and_then(millis)))
    })
}

/// What a hook's event says of the turn: a message taken or a tool about to run, going; the turn or the session over,
/// or Claude Code waiting for the person (its idle notice), not; anything else (a permission asked) says nothing.
pub fn hook_turn(v: &Value) -> Option<&'static str> {
    match v["hook_event_name"].as_str()? {
        "UserPromptSubmit" | "PreToolUse" => Some("working"),
        "Stop" | "SessionEnd" => Some("idle"),
        "Notification" => {
            let idle = v["notification_type"] == "idle_prompt" || v["message"].as_str().is_some_and(|m| m.contains("waiting for your input"));
            idle.then_some("idle")
        }
        _ => None,
    }
}

/// `2026-12-02T07:07:07.123Z` (Claude Code's UTC times) → ms since 1970; None for any other shape.
fn millis(t: &str) -> Option<i64> {
    let n = |r: std::ops::Range<usize>| t.get(r)?.parse::<i64>().ok();
    let (y, mo, d, h, mi, s) = (n(0..4)?, n(5..7)?, n(8..10)?, n(11..13)?, n(14..16)?, n(17..19)?);
    let frac = t.get(19..).filter(|r| r.starts_with('.')).map(|r| r[1..].trim_end_matches('Z'));
    let ms = frac.map_or(Some(0), |f| format!("{:0<3}", &f[..f.len().min(3)]).parse::<i64>().ok())?;
    // days from 1970-01-01 (Howard Hinnant's days_from_civil)
    let y = if mo <= 2 { y - 1 } else { y };
    let era = y.div_euclid(400);
    let yoe = y - era * 400;
    let doy = (153 * (mo + if mo > 2 { -3 } else { 9 }) + 2) / 5 + d - 1;
    let days = era * 146_097 + yoe * 365 + yoe / 4 - yoe / 100 + doy - 719_468;
    Some(((days * 24 + h) * 60 + mi) * 60_000 + s * 1000 + ms)
}

/// A reply that counts for the context: not a synthetic one (an interrupted turn's placeholder has no real usage).
fn v_main(m: &Value) -> bool {
    m["model"].as_str().is_some_and(|x| x != "<synthetic>")
}

/// How much of the model's context a reply used (0–1): its input, cached or not. The window: 1M for a `[1m]` model or
/// once a reply used more than 200k, else 200k.
pub fn context_used(usage: &Value, model: &str) -> Option<f64> {
    let n = |k: &str| usage[k].as_u64().unwrap_or(0);
    let used = n("input_tokens") + n("cache_read_input_tokens") + n("cache_creation_input_tokens");
    if used == 0 {
        return None;
    }
    let window = if model.contains("[1m]") || used > 200_000 { 1_000_000 } else { 200_000 };
    Some((used as f64 / window as f64).min(1.0))
}

/// One line of the file as an entry, or None for bookkeeping (titles, modes, snapshots, a sub-agent's own lines).
pub fn entry(v: &Value) -> Option<Value> {
    if v["type"] == "attachment" {
        return sent_while_working(v);
    }
    let role = v["type"].as_str().filter(|t| *t == "user" || *t == "assistant")?;
    if v["isMeta"] == true || v["isSidechain"] == true {
        return None;
    }
    let content = &v["message"]["content"];
    let blocks: Vec<Value> = match content {
        Value::String(s) => vec![json!({ "kind": "text", "text": s })],
        Value::Array(list) => list.iter().filter_map(block).collect(),
        _ => vec![],
    };
    if blocks.is_empty() {
        return None;
    }
    // a user line that only answers tools is the tools' answer, not the person; the summary Claude Code writes when it
    // compacts the conversation is not the person either
    let role = if role == "user" && blocks.iter().all(|b| b["kind"] == "result") {
        "tool"
    } else if v["isCompactSummary"] == true {
        "summary"
    } else {
        role
    };
    Some(json!({ "role": role, "time": v["timestamp"].as_str().unwrap_or_default(), "id": v["message"]["id"].as_str().or(v["uuid"].as_str()).unwrap_or_default(), "blocks": blocks }))
}

/// A message the person sent while a turn ran: Claude Code keeps it as an attachment line (`queued_command`, from a
/// human) and hands it to the turn, not as a user line — it was missing from the conversation.
fn sent_while_working(v: &Value) -> Option<Value> {
    let a = &v["attachment"];
    if a["type"] != "queued_command" || a["origin"]["kind"].as_str().is_some_and(|k| k != "human") {
        return None;
    }
    let blocks: Vec<Value> = match &a["prompt"] {
        Value::String(s) if !s.trim().is_empty() => vec![json!({ "kind": "text", "text": s })],
        Value::Array(list) => list.iter().filter_map(block).collect(),
        _ => vec![],
    };
    if blocks.is_empty() {
        return None;
    }
    let time = a["timestamp"].as_str().or(v["timestamp"].as_str()).unwrap_or_default();
    // `queued`: the same words may come again as a plain user line (when it waited for the turn's end): drawn once
    Some(json!({ "role": "user", "time": time, "id": v["uuid"].as_str().unwrap_or_default(), "blocks": blocks, "queued": true }))
}

fn block(b: &Value) -> Option<Value> {
    match b["type"].as_str()? {
        "text" => Some(json!({ "kind": "text", "text": b["text"].as_str()? })),
        // a picture the person gave (pasted into the prompt): drawn in their message; too big a one only said
        "image" => {
            let media = b["source"]["media_type"].as_str().filter(|m| matches!(*m, "image/png" | "image/jpeg" | "image/gif" | "image/webp"))?;
            let data = b["source"]["data"].as_str().filter(|d| d.len() <= IMAGE_CHARS);
            Some(match data {
                Some(d) => json!({ "kind": "image", "media": media, "data": d }),
                None => json!({ "kind": "image", "media": media }),
            })
        }
        "thinking" => b["thinking"].as_str().filter(|t| !t.trim().is_empty()).map(|t| json!({ "kind": "thinking", "text": t })),
        // the call's own input too (its strings cut), so the view draws each tool in its shape (a command, an edit's
        // diff, a file written, a to-do list); its id pairs it with its answer when several run at once
        "tool_use" => Some(json!({ "kind": "tool", "name": b["name"].as_str().unwrap_or("tool"), "what": what(&b["input"]), "input": trimmed(&b["input"]), "id": b["id"].as_str().unwrap_or_default() })),
        "tool_result" => {
            let text = match &b["content"] {
                Value::String(s) => s.clone(),
                // a picture among the parts (a screenshot read): said, not dropped
                Value::Array(parts) => parts.iter().filter_map(|p| p["text"].as_str().map(str::to_string).or_else(|| (p["type"] == "image").then(|| "[picture]".to_string()))).collect::<Vec<_>>().join("\n"),
                _ => String::new(),
            };
            let cut = text.chars().count() > RESULT_CHARS;
            let text = if cut { format!("{}\n…", text.chars().take(RESULT_CHARS).collect::<String>()) } else { text };
            Some(json!({ "kind": "result", "text": text, "error": b["is_error"] == true, "for": b["tool_use_id"].as_str().unwrap_or_default() }))
        }
        _ => None,
    }
}

/// A tool call's input as the view needs it: every string cut to [`INPUT_CHARS`] (a file written whole, a long prompt),
/// the shape kept.
fn trimmed(v: &Value) -> Value {
    match v {
        Value::String(s) if s.chars().count() > INPUT_CHARS => json!(format!("{}\n…", s.chars().take(INPUT_CHARS).collect::<String>())),
        Value::Array(a) => Value::Array(a.iter().take(200).map(trimmed).collect()),
        Value::Object(o) => Value::Object(o.iter().map(|(k, x)| (k.clone(), trimmed(x))).collect()),
        x => x.clone(),
    }
}

/// A tool call in one line: its description, command, file, pattern or query — the first of those it has.
fn what(input: &Value) -> String {
    let line = ["description", "command", "file_path", "path", "pattern", "query", "url", "prompt"]
        .iter()
        .find_map(|k| input[*k].as_str())
        .map(str::to_string)
        .unwrap_or_else(|| input.to_string());
    let line = line.lines().next().unwrap_or_default().to_string();
    if line.chars().count() > 160 { format!("{}…", line.chars().take(160).collect::<String>()) } else { line }
}

#[cfg(test)]
mod tests {
    use super::*;

    const A: &str = "0b1c2d3e-4f50-4617-8293-a4b5c6d7e8f9";

    #[test]
    fn a_vaults_conversations_live_under_its_folder_made_a_name() {
        assert_eq!(project_dir(Path::new("/h/.claude"), Path::new("/home/u/My Vault.x")), PathBuf::from("/h/.claude/projects/-home-u-My-Vault-x"));
        assert!(is_id(A) && !is_id("../x") && !is_id("0b1c2d3e"));
        let t = tempfile::tempdir().unwrap();
        assert_eq!(tab_conversation(t.path(), A).as_deref(), Some(A), "no report: the tab's own");
        let moved = "9b41ad3f-16d6-454e-956a-8cbf0de58e52";
        std::fs::create_dir_all(t.path().join(".atlas/cache/agent-sessions")).unwrap();
        std::fs::write(t.path().join(format!(".atlas/cache/agent-sessions/{A}.json")), format!(r#"{{"session_id":"{moved}"}}"#)).unwrap();
        assert_eq!(tab_conversation(t.path(), A).as_deref(), Some(moved), "moved by /clear");
        assert_eq!(tab_conversation(t.path(), "../x"), None);
    }

    #[test]
    fn a_turn_starts_with_the_persons_message_and_ends_with_its_duration_line() {
        let t = tempfile::tempdir().unwrap();
        let file = t.path().join("x.jsonl");
        let user = |text: &str| json!({ "type": "user", "timestamp": "t", "uuid": "u", "message": { "role": "user", "content": text } });
        let write = |lines: &[Value]| std::fs::write(&file, lines.iter().map(|l| format!("{l}\n")).collect::<String>()).unwrap();
        write(&[json!({ "type": "permission-mode", "permissionMode": "plan" }), user("Fix the scroll")]);
        let p = piece(&file, 0).unwrap();
        assert_eq!((p["turn"].as_str(), p["mode"].as_str()), (Some("working"), Some("plan")));
        write(&[user("Fix the scroll"), json!({ "type": "system", "subtype": "turn_duration", "durationMs": 5 })]);
        assert_eq!(piece(&file, 0).unwrap()["turn"], "idle");
        write(&[user("Fix the scroll"), user("[Request interrupted by user]")]);
        assert_eq!(piece(&file, 0).unwrap()["turn"], "idle", "Escape ends it");
        write(&[json!({ "type": "system", "subtype": "turn_duration" }), user("<command-name>/model</command-name>")]);
        assert_eq!(piece(&file, 0).unwrap()["turn"], "idle", "a slash command is no turn");
        let end = json!({ "type": "system", "subtype": "turn_duration" });
        let notice = user("<task-notification>\n<task-id>b1</task-id>\n<status>stopped</status>\n</task-notification>");
        write(&[end.clone(), notice.clone()]);
        assert_eq!(piece(&file, 0).unwrap()["turn"], "idle", "a notice nobody answered is no turn");
        let reply = json!({ "type": "assistant", "timestamp": "t", "uuid": "a", "message": { "role": "assistant", "model": "claude-opus-5-5", "content": [{ "type": "text", "text": "The task stopped." }] } });
        write(&[end.clone(), notice, reply.clone()]);
        assert_eq!(piece(&file, 0).unwrap()["turn"], "working", "Claude answering it is");
        write(&[reply, end]);
        assert_eq!(piece(&file, 0).unwrap()["turn"], "idle");
    }

    #[test]
    fn the_newer_of_the_transcript_and_claude_codes_hooks_says_the_turn() {
        assert_eq!(millis("1970-01-01T00:00:01.5Z"), Some(1500));
        assert_eq!(millis("2026-12-02T07:07:07.123Z"), Some(1_796_195_227_123));
        assert_eq!(millis("2000-03-01T00:00:00Z"), Some(951_868_800_000));
        let t = tempfile::tempdir().unwrap();
        let file = t.path().join("x.jsonl");
        let at = |ms: u64| std::time::UNIX_EPOCH + std::time::Duration::from_millis(ms);
        let hook = |e: &str, ms: u64| Some((json!({ "session_id": A, "hook_event_name": e }), at(ms)));
        let user = json!({ "type": "user", "timestamp": "1970-01-01T00:00:10Z", "uuid": "u", "message": { "role": "user", "content": "Go" } });
        std::fs::write(&file, format!("{user}\n")).unwrap();
        assert_eq!(turn_now(&file, A, None), Some("working"));
        assert_eq!(turn_now(&file, A, hook("SessionEnd", 20_000)), Some("idle"), "the session ended mid-turn");
        assert_eq!(turn_now(&file, A, hook("Stop", 5_000)), Some("working"), "an older hook says nothing new");
        assert_eq!(turn_now(&file, "other", hook("SessionEnd", 20_000)), Some("working"), "another conversation's hook");
        let esc = json!({ "type": "user", "timestamp": "1970-01-01T00:00:30Z", "uuid": "e", "message": { "role": "user", "content": "[Request interrupted by user]" } });
        std::fs::write(&file, format!("{user}\n{esc}\n")).unwrap();
        assert_eq!(turn_now(&file, A, hook("PreToolUse", 20_000)), Some("idle"), "Esc fires no Stop hook");
        let idle = Some((json!({ "session_id": A, "hook_event_name": "Notification", "notification_type": "idle_prompt" }), at(40_000)));
        std::fs::write(&file, format!("{user}\n")).unwrap();
        assert_eq!(turn_now(&file, A, idle), Some("idle"), "Claude Code waiting for the person");
        let asked = Some((json!({ "session_id": A, "hook_event_name": "Notification", "notification_type": "permission_prompt" }), at(40_000)));
        assert_eq!(turn_now(&file, A, asked), Some("working"), "a permission asked says nothing");
    }

    #[test]
    fn a_message_sent_while_a_turn_ran_is_the_persons() {
        let line = json!({ "type": "attachment", "uuid": "a1", "timestamp": "t0", "attachment": { "type": "queued_command",
            "prompt": "also the seminars", "commandMode": "prompt", "origin": { "kind": "human" }, "timestamp": "t1" } });
        let e = entry(&line).unwrap();
        assert_eq!(e, json!({ "role": "user", "time": "t1", "id": "a1", "blocks": [{ "kind": "text", "text": "also the seminars" }], "queued": true }));
        let other = json!({ "type": "attachment", "attachment": { "type": "queued_command", "prompt": "x", "origin": { "kind": "task" } } });
        assert!(entry(&other).is_none(), "not the person's");
        assert!(entry(&json!({ "type": "attachment", "attachment": { "type": "file" } })).is_none());
    }

    #[test]
    fn a_picture_the_person_pasted_is_carried_with_their_words() {
        let line = json!({ "type": "user", "uuid": "u1", "timestamp": "t", "message": { "role": "user", "content": [
            { "type": "text", "text": "[Image #1] put ours side by side" },
            { "type": "image", "source": { "type": "base64", "media_type": "image/png", "data": "iVBORw0KGgo=" } },
            { "type": "image", "source": { "type": "base64", "media_type": "image/png", "data": "A".repeat(IMAGE_CHARS + 1) } },
            { "type": "image", "source": { "type": "base64", "media_type": "text/html", "data": "PGI+" } },
        ] } });
        let e = entry(&line).unwrap();
        assert_eq!(e["role"], "user");
        let b = e["blocks"].as_array().unwrap();
        assert_eq!(b.len(), 3, "an image of another type is not carried");
        assert_eq!(b[1], json!({ "kind": "image", "media": "image/png", "data": "iVBORw0KGgo=" }));
        assert_eq!(b[2], json!({ "kind": "image", "media": "image/png" }), "too big: said, not carried");
    }

    #[test]
    fn what_was_said_is_kept_and_bookkeeping_left_out() {
        let lines = [
            json!({ "type": "ai-title", "aiTitle": "Fixing the scroll" }),
            json!({ "type": "user", "message": { "content": "What is $E=mc^2$?" }, "timestamp": "t1" }),
            json!({ "type": "user", "isMeta": true, "message": { "content": "caveat" } }),
            json!({ "type": "assistant", "message": { "id": "m1", "content": [{ "type": "thinking", "thinking": "hmm" }] } }),
            json!({ "type": "assistant", "message": { "id": "m1", "content": [{ "type": "tool_use", "name": "Bash", "input": { "command": "ls\nmore", "description": "List files" } }] } }),
            json!({ "type": "user", "message": { "content": [{ "type": "tool_result", "content": [{ "type": "text", "text": "a.md" }], "is_error": false }] } }),
            json!({ "type": "assistant", "message": { "id": "m2", "content": [{ "type": "text", "text": "It is **energy**: $$E=mc^2$$" }] } }),
            json!({ "type": "assistant", "isSidechain": true, "message": { "content": [{ "type": "text", "text": "a sub-agent" }] } }),
            json!({ "type": "mode", "mode": "x" }),
            json!({ "type": "user", "isCompactSummary": true, "message": { "content": "This session is being continued…" } }),
        ];
        let entries: Vec<Value> = lines.iter().filter_map(entry).collect();
        let roles: Vec<&str> = entries.iter().map(|e| e["role"].as_str().unwrap()).collect();
        assert_eq!(roles, ["user", "assistant", "assistant", "tool", "assistant", "summary"], "a compaction summary is not the person");
        assert_eq!(entries[2]["blocks"][0], json!({ "kind": "tool", "name": "Bash", "what": "List files", "input": { "command": "ls\nmore", "description": "List files" }, "id": "" }));
        assert_eq!(trimmed(&json!({ "content": "x".repeat(INPUT_CHARS + 5) }))["content"].as_str().unwrap().chars().count(), INPUT_CHARS + 2);
        assert_eq!(entries[3]["blocks"][0]["text"], "a.md");
        assert_eq!(entries[4]["blocks"][0]["text"], "It is **energy**: $$E=mc^2$$");

        let t = tempfile::tempdir().unwrap();
        let file = t.path().join(format!("{A}.jsonl"));
        let text: String = lines.iter().map(|l| format!("{l}\n")).collect();
        std::fs::write(&file, &text).unwrap();
        let list = conversations(t.path(), 10, &mut Titles::new());
        assert_eq!((list[0]["id"].as_str(), list[0]["title"].as_str()), (Some(A), Some("Fixing the scroll")));
        // pieces: whole lines, from where the last stopped; a shorter file is read again from its start
        std::fs::write(&file, format!("{text}{{\"type\":\"user\",\"mess")).unwrap();
        let p = piece(&file, 0).unwrap();
        assert_eq!((p["size"].as_u64(), p["entries"].as_array().unwrap().len()), (Some(text.len() as u64), 6), "the half-written line waits");
        std::fs::write(&file, format!("{text}{}\n", json!({ "type": "user", "message": { "content": "next" } }))).unwrap();
        let next = piece(&file, p["size"].as_u64().unwrap()).unwrap();
        assert_eq!(next["entries"][0]["blocks"][0]["text"], "next");
        assert_eq!(piece(&file, 1 << 30).unwrap()["restart"], true);
        let used = context_used(&json!({ "input_tokens": 10, "cache_read_input_tokens": 49_990, "output_tokens": 5 }), "claude-opus").unwrap();
        assert!((used - 0.25).abs() < 1e-9, "{used}");
        assert_eq!(context_used(&json!({}), "x"), None);
    }
}
