//! Codex's conversations, read for the plugin's rendered view (the shared agent chat, ui/src/lib/agent-chat): Codex
//! keeps each session as a "rollout", `<CODEX_HOME>/sessions/YYYY/MM/DD/rollout-<time>-<uuid>.jsonl`, one JSON object
//! per line — `{ timestamp, type, payload }` with `type` one of `session_meta` (its id and the folder it ran in),
//! `turn_context` (the model), `response_item` (what was said: messages, reasoning, tool calls and their outputs),
//! `event_msg` (the UI's events: token counts with the plan's limits, an interrupted turn) and `compacted`. Older
//! rollouts wrote the items bare, without the wrapper: both are read. Everything is read by shape, so a field Codex adds
//! later is ignored rather than breaking the view.
//!
//! The entries have the agent chat's shape (types.ts): `{ role, time, id, blocks: [text | thinking | tool | result] }`.
use serde_json::{json, Value};
use std::io::{Read, Seek, SeekFrom};
use std::path::{Path, PathBuf};

/// The most read at once: a long conversation arrives in a few pieces, the newest last.
pub const PIECE: u64 = 4 << 20;
/// A tool's answer is cut to this many characters.
const RESULT_CHARS: usize = 4000;
/// A tool call's strings, as long as the view shows them.
const INPUT_CHARS: usize = 6000;

/// Is `id` a session id (a UUID), never a path.
pub fn is_id(id: &str) -> bool {
    let parts: Vec<&str> = id.split('-').collect();
    parts.iter().map(|p| p.len()).eq([8, 4, 4, 4, 12]) && parts.iter().all(|p| p.chars().all(|c| c.is_ascii_hexdigit()))
}

/// Every rollout under `<home>/sessions` (year/month/day folders), with when it was last written (ms), newest first.
pub fn rollouts(home: &Path) -> Vec<(u64, PathBuf)> {
    let mut out = Vec::new();
    let mut stack = vec![(home.join("sessions"), 0)];
    while let Some((dir, depth)) = stack.pop() {
        for e in std::fs::read_dir(&dir).into_iter().flatten().flatten() {
            let p = e.path();
            if p.is_dir() && depth < 4 {
                stack.push((p, depth + 1));
            } else if p.extension().is_some_and(|x| x == "jsonl") && p.file_name().is_some_and(|n| n.to_string_lossy().starts_with("rollout-")) {
                let ms = e.metadata().ok().and_then(|m| m.modified().ok()).and_then(|t| t.duration_since(std::time::UNIX_EPOCH).ok()).map_or(0, |d| d.as_millis() as u64);
                out.push((ms, p));
            }
        }
    }
    out.sort_by_key(|a| std::cmp::Reverse(a.0));
    out
}

/// A rollout's session (thread) id, from its name as Codex writes it: `rollout-<YYYY-MM-DDThh-mm-ss>-<uuid>.jsonl`, or
/// `…-<uuid>_<rollout uuid>.jsonl` once a thread was reverted (the same thread, another file).
pub fn id_of(file: &Path) -> Option<String> {
    let name = file.file_name()?.to_string_lossy().into_owned();
    let core = name.strip_prefix("rollout-")?.strip_suffix(".jsonl")?;
    let ids = core.get(20..)?;
    let id = ids.split_once('_').map_or(ids, |(thread, _)| thread).to_string();
    is_id(&id).then_some(id)
}

/// The first line's `session_meta`: the session's id, the folder it ran in, when it started.
pub fn meta(file: &Path) -> Option<Value> {
    let mut first = String::new();
    std::io::BufRead::read_line(&mut std::io::BufReader::new(std::fs::File::open(file).ok()?), &mut first).ok()?;
    let v: Value = serde_json::from_str(first.trim()).ok()?;
    let p = if v["type"] == "session_meta" { v["payload"].clone() } else if v["id"].is_string() && v["cwd"].is_string() { v } else { return None };
    Some(p)
}

/// The same folder, however it is written (a symlink, a trailing slash).
fn same_dir(a: &str, b: &Path) -> bool {
    let canon = |p: &Path| std::fs::canonicalize(p).unwrap_or_else(|_| p.to_path_buf());
    canon(Path::new(a.trim_end_matches('/'))) == canon(b)
}

/// The rollout the Codex running in an Atlas tab has open for writing, found through /proc (Linux): the process whose
/// environment has `ATLAS_AGENT_TAB=<tab>` (the core gives it to every agent terminal) and a file descriptor on a
/// rollout. Exact where the time-based guess is not: two tabs started together, or `/new` moving the tab to a new
/// session. Several open (a turn closing one as another begins): the latest written. None elsewhere, or before Codex
/// wrote its first line (it creates the file on the first message).
fn open_rollout(tab: &str) -> Option<PathBuf> {
    let want = format!("ATLAS_AGENT_TAB={tab}");
    let mut found: Vec<(std::time::SystemTime, PathBuf)> = Vec::new();
    for proc_dir in std::fs::read_dir("/proc").ok()?.flatten() {
        let name = proc_dir.file_name();
        if !name.to_string_lossy().bytes().all(|b| b.is_ascii_digit()) {
            continue;
        }
        let Ok(env) = std::fs::read(proc_dir.path().join("environ")) else { continue };
        if !env.split(|&b| b == 0).any(|kv| kv == want.as_bytes()) {
            continue;
        }
        for fd in std::fs::read_dir(proc_dir.path().join("fd")).into_iter().flatten().flatten() {
            let Ok(target) = std::fs::read_link(fd.path()) else { continue };
            if id_of(&target).is_some() && target.extension().is_some_and(|x| x == "jsonl") {
                let at = std::fs::metadata(&target).and_then(|m| m.modified()).unwrap_or(std::time::UNIX_EPOCH);
                found.push((at, target));
            }
        }
    }
    found.into_iter().max_by_key(|(at, _)| *at).map(|(_, f)| f)
}

/// The rollout an Atlas tab holds: the one its Codex has open (`open_rollout`, written as the tab's report when it
/// changed), else the one its report names (`.atlas/cache/agent-sessions/<tab>.json`), else — Codex
/// chooses its own ids, so a new tab's is found — the first session started in this vault since the tab's program
/// started (`started`, ms) that no other tab has claimed, which is then written as the tab's report (so the tab resumes
/// it after a restart: plugin.toml's `resume_session`).
pub fn tab_rollout(root: &Path, home: &Path, tab: &str, started: u64) -> Option<PathBuf> {
    if !is_id(tab) {
        return None;
    }
    let reports = root.join(".atlas/cache/agent-sessions");
    let report = reports.join(format!("{tab}.json"));
    let write_report = |file: &Path| {
        if let Some(id) = id_of(file) {
            let line = json!({ "session_id": id }).to_string();
            if std::fs::read_to_string(&report).ok().as_deref() != Some(line.as_str()) {
                let _ = std::fs::create_dir_all(&reports);
                let _ = std::fs::write(&report, line);
            }
        }
    };
    if let Some(open) = open_rollout(tab) {
        write_report(&open);
        return Some(open);
    }
    let all = rollouts(home);
    let reported = std::fs::read_to_string(&report).ok().and_then(|t| serde_json::from_str::<Value>(&t).ok()).and_then(|v| v["session_id"].as_str().map(str::to_string));
    if let Some(id) = reported.filter(|id| is_id(id)) {
        if let Some((_, f)) = all.iter().find(|(_, f)| id_of(f).as_deref() == Some(&id)) {
            return Some(f.clone());
        }
    }
    // claimed by another tab: every report's id
    let claimed: Vec<String> = std::fs::read_dir(&reports).into_iter().flatten().flatten()
        .filter(|e| e.path() != report)
        .filter_map(|e| std::fs::read_to_string(e.path()).ok())
        .filter_map(|t| serde_json::from_str::<Value>(&t).ok())
        .filter_map(|v| v["session_id"].as_str().map(str::to_string))
        .collect();
    let since = started.saturating_sub(10_000); // the clocks of the file and the page are the same machine's
    let mut fresh: Vec<(u64, PathBuf)> = all.into_iter()
        .filter(|(_, f)| id_of(f).is_some_and(|id| !claimed.contains(&id)))
        .filter_map(|(ms, f)| {
            let m = meta(&f)?;
            let began = m["timestamp"].as_str().and_then(iso_ms).unwrap_or(ms);
            (same_dir(m["cwd"].as_str().unwrap_or_default(), root) && (started == 0 || began >= since)).then_some((began, f))
        })
        .collect();
    fresh.sort_by_key(|(began, _)| *began);
    let (_, file) = fresh.into_iter().next()?;
    write_report(&file);
    Some(file)
}

/// `2025-10-01T12:34:56.789Z` as ms since 1970 (UTC; what Codex writes), without a date library.
pub fn iso_ms(s: &str) -> Option<u64> {
    let (date, time) = s.split_once('T')?;
    let mut d = date.split('-').map(|x| x.parse::<i64>());
    let (y, mo, da) = (d.next()?.ok()?, d.next()?.ok()?, d.next()?.ok()?);
    let time = time.trim_end_matches('Z');
    let time = time.split(['+']).next()?;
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

/// A piece of rollout `file` from byte `from`: whole lines only, read into entries, with the model and the context
/// used when this piece says (a `turn_context`, a `token_count`).
pub fn piece(file: &Path, from: u64) -> std::io::Result<Value> {
    let mut f = std::fs::File::open(file)?;
    let len = f.metadata()?.len();
    let restart = len < from;
    let start = if restart { 0 } else { from };
    f.seek(SeekFrom::Start(start))?;
    let mut buf = Vec::new();
    let read = f.take(PIECE.min(len - start)).read_to_end(&mut buf)? as u64;
    let end = buf.iter().rposition(|&b| b == b'\n').map_or(0, |i| i + 1);
    buf.truncate(end);
    let size = start + end as u64;
    let lines: Vec<Value> = String::from_utf8_lossy(&buf).lines().filter_map(|l| serde_json::from_str::<Value>(l).ok()).collect();
    let mut entries = Vec::new();
    let (mut model, mut context, mut turn, mut mode) = (Value::Null, Value::Null, Value::Null, Value::Null);
    for v in &lines {
        let (kind, p) = unwrap(v);
        match kind {
            "turn_context" => {
                if let Some(m) = p["model"].as_str() {
                    // the reasoning effort beside the model, as Codex's own status line has it
                    model = json!(match p["effort"].as_str() { Some(e) => format!("{m} · {e}"), None => m.to_string() });
                }
                // what Codex may do unasked: the approval policy ("on-request", "never"…)
                if let Some(a) = p["approval_policy"].as_str() { mode = json!(a) }
            }
            // a turn begins and ends (`task_*`, `turn_*` in newer wire formats): the view's working bar, exactly
            "event_msg" if matches!(p["type"].as_str(), Some("task_started" | "turn_started")) => turn = json!("working"),
            "event_msg" if matches!(p["type"].as_str(), Some("task_complete" | "turn_complete" | "turn_aborted")) => turn = json!("idle"),
            "event_msg" if p["type"] == "token_count" => {
                let info = &p["info"];
                let window = info["model_context_window"].as_f64().unwrap_or(0.0);
                let used = info["last_token_usage"]["input_tokens"].as_f64().unwrap_or(0.0);
                if window > 0.0 && used > 0.0 { context = json!((used / window).min(1.0)); }
            }
            _ => {}
        }
        if let Some(e) = entry(v) {
            entries.push(e);
        }
    }
    let mut out = json!({ "size": size, "restart": restart, "more": read == PIECE && size < len, "entries": entries });
    if !model.is_null() { out["model"] = model; }
    if !context.is_null() { out["context"] = context; }
    if !turn.is_null() { out["turn"] = turn; }
    if !mode.is_null() { out["mode"] = mode; }
    Ok(out)
}

/// A line's type and payload: `{ type, payload }`, or an older rollout's bare item (its own `type`).
fn unwrap(v: &Value) -> (&str, &Value) {
    match v.get("payload") {
        Some(p) => (v["type"].as_str().unwrap_or_default(), p),
        None => ("response_item", v),
    }
}

/// What Codex puts in the person's place but the person did not say: its environment, the folder's instructions.
fn injected(text: &str) -> bool {
    let t = text.trim_start();
    t.starts_with("<environment_context>") || t.starts_with("<user_instructions>") || t.starts_with("# AGENTS.md instructions") || t.starts_with("<INSTRUCTIONS>")
}

fn cut(s: &str, n: usize) -> String {
    if s.chars().count() > n { format!("{}\n…", s.chars().take(n).collect::<String>()) } else { s.to_string() }
}

/// Every string of a tool's input cut to [`INPUT_CHARS`], the shape kept.
fn trimmed(v: &Value) -> Value {
    match v {
        Value::String(s) => json!(cut(s, INPUT_CHARS)),
        Value::Array(a) => Value::Array(a.iter().take(200).map(trimmed).collect()),
        Value::Object(o) => Value::Object(o.iter().map(|(k, x)| (k.clone(), trimmed(x))).collect()),
        x => x.clone(),
    }
}

/// A tool call in one line: its command, file, pattern or query — the first of those it has.
fn what(input: &Value) -> String {
    let line = ["description", "command", "cmd", "file_path", "path", "pattern", "query", "url", "prompt"]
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

/// A tool's output as text, and whether it failed: Codex wraps a command's in `{"output", "metadata": {"exit_code"}}`
/// (as a JSON string), newer ones send content parts.
fn output(o: &Value) -> (String, bool) {
    let parsed = o.as_str().and_then(|s| serde_json::from_str::<Value>(s).ok().filter(Value::is_object));
    let o = parsed.as_ref().unwrap_or(o);
    match o {
        Value::String(s) => plain_output(s),
        Value::Array(parts) => (parts.iter().filter_map(|p| p["text"].as_str()).collect::<Vec<_>>().join("\n"), false),
        Value::Object(_) => {
            let text = o["output"].as_str().or(o["content"].as_str()).map(str::to_string).unwrap_or_else(|| o.to_string());
            let failed = o["metadata"]["exit_code"].as_i64().is_some_and(|c| c != 0) || o["success"] == false;
            (text, failed)
        }
        _ => (String::new(), false),
    }
}

/// A command's output as Codex now writes it, plain text under a header: `Exit code: 1` (or `Process exited with code
/// 1`), `Wall time: …`, … then `Output:` and the output. The output alone, failed when the code is not 0; text
/// without that header is returned whole.
fn plain_output(s: &str) -> (String, bool) {
    let Some(at) = s.find("Output:\n").or_else(|| s.ends_with("Output:").then_some(s.len() - 7)) else { return (s.to_string(), false) };
    let head = &s[..at];
    let known = head.lines().all(|l| {
        let l = l.trim();
        l.is_empty() || ["Exit code:", "Process exited with code", "Wall time:", "Chunk ID:", "Process running with", "Original token count:", "Total output lines:"].iter().any(|k| l.starts_with(k))
    });
    if !known {
        return (s.to_string(), false);
    }
    let code = head.lines().find_map(|l| l.trim().strip_prefix("Exit code:").or_else(|| l.trim().strip_prefix("Process exited with code")).and_then(|c| c.trim().parse::<i64>().ok()));
    let body = s[at..].strip_prefix("Output:").unwrap_or_default().strip_prefix('\n').unwrap_or_default();
    (body.to_string(), code.is_some_and(|c| c != 0))
}

/// One line of the rollout as an entry, or None for what the view does not draw.
pub fn entry(v: &Value) -> Option<Value> {
    let time = v["timestamp"].as_str().unwrap_or_default();
    let (kind, p) = unwrap(v);
    let one = |role: &str, block: Value| Some(json!({ "role": role, "time": time, "id": "", "blocks": [block] }));
    match kind {
        "compacted" => one("summary", json!({ "kind": "text", "text": p["message"].as_str().unwrap_or("The conversation was compacted.") })),
        "event_msg" if p["type"] == "turn_aborted" => one("assistant", json!({ "kind": "text", "text": "*Interrupted.*" })),
        "response_item" => match p["type"].as_str()? {
            "message" => {
                let role = p["role"].as_str()?;
                let text: Vec<&str> = p["content"].as_array()?.iter().filter_map(|c| c["text"].as_str()).collect();
                let text = text.join("\n\n");
                match role {
                    "user" if !text.trim().is_empty() && !injected(&text) => one("user", json!({ "kind": "text", "text": text })),
                    "assistant" if !text.trim().is_empty() => one("assistant", json!({ "kind": "text", "text": text })),
                    _ => None,
                }
            }
            "reasoning" => {
                let text: Vec<&str> = p["summary"].as_array().into_iter().flatten().filter_map(|s| s["text"].as_str()).collect();
                (!text.is_empty()).then_some(()).and_then(|_| one("assistant", json!({ "kind": "thinking", "text": text.join("\n\n") })))
            }
            "function_call" => {
                let args = p["arguments"].as_str().and_then(|a| serde_json::from_str::<Value>(a).ok()).unwrap_or_else(|| json!({ "arguments": p["arguments"] }));
                let input = trimmed(&args);
                one("assistant", json!({ "kind": "tool", "name": p["name"].as_str().unwrap_or("tool"), "what": what(&args), "input": input, "id": p["call_id"].as_str().unwrap_or_default() }))
            }
            "custom_tool_call" => {
                let raw = p["input"].as_str().unwrap_or_default();
                let name = p["name"].as_str().unwrap_or("tool");
                // apply_patch's input is the patch itself
                let input = if raw.trim_start().starts_with("*** Begin Patch") { json!({ "patch": cut(raw, INPUT_CHARS) }) } else { json!({ "input": cut(raw, INPUT_CHARS) }) };
                one("assistant", json!({ "kind": "tool", "name": name, "what": name, "input": input, "id": p["call_id"].as_str().unwrap_or_default() }))
            }
            "local_shell_call" => {
                let input = json!({ "command": p["action"]["command"].clone() });
                one("assistant", json!({ "kind": "tool", "name": "shell", "what": what(&input), "input": input, "id": p["call_id"].as_str().or(p["id"].as_str()).unwrap_or_default() }))
            }
            "web_search_call" => {
                let input = json!({ "query": p["action"]["query"].as_str().unwrap_or_default() });
                // no output line follows a search: answered at once so it does not show as running
                Some(json!({ "role": "assistant", "time": time, "id": "", "blocks": [
                    { "kind": "tool", "name": "web_search", "what": what(&input), "input": input, "id": "" },
                    { "kind": "result", "text": "", "error": false, "for": "" },
                ] }))
            }
            "function_call_output" | "custom_tool_call_output" | "local_shell_call_output" => {
                let (text, error) = output(&p["output"]);
                one("tool", json!({ "kind": "result", "text": cut(&text, RESULT_CHARS), "error": error, "for": p["call_id"].as_str().unwrap_or_default() }))
            }
            _ => None,
        },
        _ => None,
    }
}

/// The plan's limits as Codex last reported them (a `token_count`'s `rate_limits`), from the newest rollout that has
/// them: `[{ label, percent, resets_at (ms) }]`, the 5-hour window first.
pub fn limits(home: &Path) -> Value {
    for (ms, file) in rollouts(home).into_iter().take(12) {
        let Ok(text) = std::fs::read_to_string(&file) else { continue };
        let Some((at, rl)) = text.lines().rev().filter_map(|l| serde_json::from_str::<Value>(l).ok()).find_map(|v| {
            let (kind, p) = unwrap(&v);
            (kind == "event_msg" && p["type"] == "token_count" && p["rate_limits"].is_object()).then(|| (v["timestamp"].as_str().and_then(iso_ms).unwrap_or(ms), p["rate_limits"].clone()))
        }) else { continue };
        let one = |w: &Value, fallback: &str| -> Option<Value> {
            let percent = w["used_percent"].as_f64()?;
            let minutes = w["window_minutes"].as_u64().unwrap_or(0);
            let label = match minutes { 300 => "5-hour".to_string(), 10_080 => "week".to_string(), 0 => fallback.to_string(), m if m % 1440 == 0 => format!("{} days", m / 1440), m => format!("{} h", m / 60) };
            let resets = w["resets_at"].as_u64().map(|s| s * 1000).or_else(|| w["resets_in_seconds"].as_u64().map(|s| at + s * 1000));
            Some(json!({ "label": label, "percent": percent, "resets_at": resets, "weekly": minutes >= 1440 }))
        };
        let list: Vec<Value> = [one(&rl["primary"], "session"), one(&rl["secondary"], "week")].into_iter().flatten().collect();
        // the plan ("plus", "pro"…) and its credits, when Codex says (credits go on once a limit is reached)
        let credits = &rl["credits"];
        let credits = credits.is_object().then(|| json!({ "has": credits["has_credits"], "unlimited": credits["unlimited"], "balance": credits["balance"] }));
        return json!({ "limits": list, "as_of": at, "plan": rl["plan_type"], "credits": credits });
    }
    json!({ "limits": [], "as_of": null })
}

#[cfg(test)]
mod tests {
    use super::*;

    const A: &str = "0b1c2d3e-4f50-4617-8293-a4b5c6d7e8f9";

    fn rollout_lines(cwd: &str) -> Vec<Value> {
        vec![
            json!({ "timestamp": "2026-12-01T10:00:00.000Z", "type": "session_meta", "payload": { "id": A, "timestamp": "2026-12-01T10:00:00.000Z", "cwd": cwd } }),
            json!({ "timestamp": "2026-12-01T10:00:01.000Z", "type": "turn_context", "payload": { "model": "gpt-5-codex", "cwd": cwd } }),
            json!({ "timestamp": "t", "type": "response_item", "payload": { "type": "message", "role": "user", "content": [{ "type": "input_text", "text": "<environment_context>x</environment_context>" }] } }),
            json!({ "timestamp": "t", "type": "response_item", "payload": { "type": "message", "role": "user", "content": [{ "type": "input_text", "text": "List the notes" }] } }),
            json!({ "timestamp": "t", "type": "response_item", "payload": { "type": "reasoning", "summary": [{ "type": "summary_text", "text": "**Looking**" }], "encrypted_content": "zz" } }),
            json!({ "timestamp": "t", "type": "response_item", "payload": { "type": "function_call", "name": "shell", "arguments": "{\"command\":[\"bash\",\"-lc\",\"ls notes\"]}", "call_id": "c1" } }),
            json!({ "timestamp": "t", "type": "response_item", "payload": { "type": "function_call_output", "call_id": "c1", "output": "{\"output\":\"a.md\\n\",\"metadata\":{\"exit_code\":0}}" } }),
            json!({ "timestamp": "t", "type": "response_item", "payload": { "type": "custom_tool_call", "name": "apply_patch", "input": "*** Begin Patch\n*** Update File: a.md\n@@\n-x\n+y\n*** End Patch", "call_id": "c2" } }),
            json!({ "timestamp": "t", "type": "response_item", "payload": { "type": "custom_tool_call_output", "call_id": "c2", "output": "{\"output\":\"failed\",\"metadata\":{\"exit_code\":1}}" } }),
            json!({ "timestamp": "t", "type": "event_msg", "payload": { "type": "agent_message", "message": "dup" } }),
            json!({ "timestamp": "t", "type": "response_item", "payload": { "type": "message", "role": "assistant", "content": [{ "type": "output_text", "text": "Done: $x^2$" }] } }),
            json!({ "timestamp": "2026-12-01T10:01:00.000Z", "type": "event_msg", "payload": { "type": "token_count",
                "info": { "last_token_usage": { "input_tokens": 68_000 }, "model_context_window": 272_000 },
                "rate_limits": { "primary": { "used_percent": 12.5, "window_minutes": 300, "resets_in_seconds": 600 }, "secondary": { "used_percent": 40.0, "window_minutes": 10080 } } } }),
        ]
    }

    #[test]
    fn a_rollout_reads_as_the_chats_entries_with_its_model_context_and_limits() {
        let t = tempfile::tempdir().unwrap();
        let (home, vault) = (t.path().join("codex"), t.path().join("vault"));
        std::fs::create_dir_all(home.join("sessions/2026/12/01")).unwrap();
        std::fs::create_dir_all(&vault).unwrap();
        let file = home.join(format!("sessions/2026/12/01/rollout-2026-12-01T10-00-00-{A}.jsonl"));
        let text: String = rollout_lines(&vault.to_string_lossy()).iter().map(|l| format!("{l}\n")).collect();
        std::fs::write(&file, &text).unwrap();

        let p = piece(&file, 0).unwrap();
        let e = p["entries"].as_array().unwrap();
        let roles: Vec<&str> = e.iter().map(|x| x["role"].as_str().unwrap()).collect();
        assert_eq!(roles, ["user", "assistant", "assistant", "tool", "assistant", "tool", "assistant"], "{e:?}");
        assert_eq!(e[0]["blocks"][0]["text"], "List the notes", "Codex's own context is not the person");
        assert_eq!(e[2]["blocks"][0]["input"]["command"][2], "ls notes");
        assert_eq!((e[3]["blocks"][0]["text"].as_str(), e[3]["blocks"][0]["error"].as_bool(), e[3]["blocks"][0]["for"].as_str()), (Some("a.md\n"), Some(false), Some("c1")));
        assert!(e[4]["blocks"][0]["input"]["patch"].as_str().unwrap().starts_with("*** Begin Patch"));
        assert_eq!(e[5]["blocks"][0]["error"], true, "a non-zero exit is a failure");
        assert_eq!(p["model"], "gpt-5-codex");
        assert!((p["context"].as_f64().unwrap() - 0.25).abs() < 1e-9);

        let l = limits(&home);
        assert_eq!(l["limits"][0]["label"], "5-hour");
        assert_eq!(l["limits"][0]["percent"], 12.5);
        assert_eq!(l["limits"][0]["resets_at"].as_u64(), Some(iso_ms("2026-12-01T10:01:00.000Z").unwrap() + 600_000));
        assert_eq!((l["limits"][1]["label"].as_str(), l["limits"][1]["weekly"].as_bool()), (Some("week"), Some(true)));

        // a tab claims the session started in its vault after it, and keeps it through its report
        let tab = "9b41ad3f-16d6-454e-956a-8cbf0de58e52";
        let started = iso_ms("2026-12-01T09:59:58.000Z").unwrap();
        assert_eq!(tab_rollout(&vault, &home, tab, started), Some(file.clone()));
        let report = std::fs::read_to_string(vault.join(format!(".atlas/cache/agent-sessions/{tab}.json"))).unwrap();
        assert!(report.contains(A));
        let other = "1b41ad3f-16d6-454e-956a-8cbf0de58e52";
        assert_eq!(tab_rollout(&vault, &home, other, started), None, "claimed by the first tab");
        assert_eq!(tab_rollout(&vault, &home, tab, 0), Some(file), "the report holds");
    }

    #[test]
    fn todays_codex_plain_outputs_turns_and_reverted_files_are_read() {
        // a command's output as plain text under Codex's header: the output alone, a non-zero code a failure
        assert_eq!(plain_output("Exit code: 0\nWall time: 0.1 seconds\nOutput:\na.md\n"), ("a.md\n".to_string(), false));
        assert_eq!(plain_output("Chunk ID: 3\nWall time: 0.0012 seconds\nProcess exited with code 2\nOutput:\nno such file"), ("no such file".to_string(), true));
        assert_eq!(plain_output("Process running with session ID 7\nWall time: 1.0 seconds\nOutput:\n"), (String::new(), false));
        assert_eq!(plain_output("Success. Updated the following files:\nM a.md\n"), ("Success. Updated the following files:\nM a.md\n".to_string(), false), "no header: whole");
        assert_eq!(plain_output("Notes:\nOutput:\nx"), ("Notes:\nOutput:\nx".to_string(), false), "an unknown header is text");

        let t = tempfile::tempdir().unwrap();
        let file = t.path().join(format!("rollout-2026-12-01T10-00-00-{A}.jsonl"));
        let lines = [
            json!({ "timestamp": "t", "type": "turn_context", "payload": { "model": "gpt-5-codex", "effort": "high", "approval_policy": "on-request", "cwd": "/v" } }),
            json!({ "timestamp": "t", "type": "event_msg", "payload": { "type": "task_started", "turn_id": "1" } }),
            json!({ "timestamp": "t", "type": "response_item", "payload": { "type": "function_call", "name": "exec_command", "arguments": "{\"cmd\":\"cargo test\"}", "call_id": "c9" } }),
            json!({ "timestamp": "t", "type": "response_item", "payload": { "type": "function_call_output", "call_id": "c9", "output": "Exit code: 101\nWall time: 3 seconds\nOutput:\nfailed" } }),
        ];
        let text: String = lines.iter().map(|l| format!("{l}\n")).collect();
        std::fs::write(&file, &text).unwrap();
        let p = piece(&file, 0).unwrap();
        assert_eq!((p["turn"].as_str(), p["model"].as_str(), p["mode"].as_str()), (Some("working"), Some("gpt-5-codex · high"), Some("on-request")));
        let e = p["entries"].as_array().unwrap();
        assert_eq!(e[0]["blocks"][0]["input"]["cmd"], "cargo test");
        assert_eq!((e[1]["blocks"][0]["text"].as_str(), e[1]["blocks"][0]["error"].as_bool()), (Some("failed"), Some(true)));
        std::fs::write(&file, format!("{text}{}\n", json!({ "timestamp": "t", "type": "event_msg", "payload": { "type": "task_complete" } }))).unwrap();
        assert_eq!(piece(&file, p["size"].as_u64().unwrap()).unwrap()["turn"], "idle");

        // a reverted thread's file keeps the thread's id first
        let rid = "2b41ad3f-16d6-454e-956a-8cbf0de58e52";
        assert_eq!(id_of(Path::new(&format!("/x/rollout-2026-12-01T10-00-00-{A}_{rid}.jsonl"))).as_deref(), Some(A));
    }

    #[test]
    fn times_and_ids_read_without_a_date_library() {
        assert_eq!(iso_ms("1970-01-01T00:00:01.500Z"), Some(1500));
        assert_eq!(iso_ms("2000-03-01T00:00:00Z"), Some(951_868_800_000));
        assert_eq!(id_of(Path::new(&format!("/x/rollout-2026-12-01T10-00-00-{A}.jsonl"))).as_deref(), Some(A));
        assert!(id_of(Path::new("/x/rollout-short.jsonl")).is_none());
    }
}
