//! AI agents as plugins (docs/refactor/REFACTOR-agents-as-plugins.md). A plugin declares an agent in its manifest (`[[agent]]`): how its
//! terminal is started, with `{setting}` placeholders filled from the plugin's own settings. The core knows no agent by
//! name: it starts what the declaration says, hands the terminal its MCP token (agents.rs) and resumes a tab's session.
use serde::{Deserialize, Serialize};
use std::collections::BTreeMap;
use std::path::Path;
use ts_rs::TS;

#[derive(Debug, Clone, Serialize, Deserialize, TS, PartialEq)]
#[ts(export)]
pub struct AgentDecl {
    /// Unique within its plugin (`claude`); the terminal's preset is `<plugin>/<id>`.
    pub id: String,
    /// "Claude": the + menu's "Claude session", the palette's "New Claude session".
    pub title: String,
    #[serde(default)]
    #[ts(optional)]
    pub icon: Option<String>,
    /// The command line. `{key}` is the plugin's setting `key`; `{key:fallback}` uses `fallback` when it is empty.
    pub command: String,
    /// Environment for the terminal; an entry whose value is empty once filled is not set.
    #[serde(default)]
    pub env: BTreeMap<String, String>,
    /// Arguments starting the tab's own session (`{session}`: the tab's id, a UUID kept in its saved layout)…
    #[serde(default)]
    pub new_session: Vec<String>,
    /// …and resuming it, used when `session_file` exists.
    #[serde(default)]
    pub resume_session: Vec<String>,
    /// A file the agent writes for a session it has: `{session}` and settings filled, one `*` for any folder.
    #[serde(default)]
    #[ts(optional)]
    pub session_file: Option<String>,
    /// Arguments, passed as written (not filled), that make the agent write its current session to the file named by
    /// `$ATLAS_SESSION_REPORT` (JSON with `session_id`) whenever it starts one: an agent may move a conversation to a
    /// new id (Claude Code on /clear, or a resume), and the tab then resumes that one, not the id it started with.
    #[serde(default)]
    pub session_report: Vec<String>,
    /// How the agent's commits are recognised (the trailer or author it writes), lower case.
    #[serde(default)]
    pub commit_marks: Vec<String>,
    /// What "send the selection to the agent" types: `{path}`, `{from}`, `{to}`.
    #[serde(default)]
    #[ts(optional)]
    pub send_selection: Option<String>,
    /// Arguments that give the agent Atlas's MCP server (`atlas mcp`), for an agent that does not read the vault's
    /// `.mcp.json` as Claude Code does (Codex: `-c mcp_servers.atlas.…`); settings filled, put right after the command's
    /// own words. Left out when the plugin's setting `mcp` is false.
    #[serde(default)]
    pub mcp: Vec<String>,
    /// Arguments a setting adds when it has a value (`model = ["--model", "{model}"]`), put after the command's own words
    /// and `mcp`: empty text, a false toggle or a missing setting adds nothing, a true toggle its arguments as written,
    /// a list its arguments once per item (`{key}` the item). How a profile chooses a model, a permission mode, folders.
    #[serde(default)]
    pub options: BTreeMap<String, Vec<String>>,
    /// The plugin's `records` setting holding the agent's profiles (`profiles`): each card a `name` and the settings it
    /// changes (an account, a model, a permission mode…), an empty field keeping the plugin's own. Each profile is one
    /// more entry of the + menu (`<plugin>/<id>@<name>`); its tabs start with the plugin's settings and the card's on top.
    #[serde(default)]
    #[ts(optional)]
    pub profiles: Option<String>,
}

/// An agent's name in a terminal spec, `<plugin>/<id>` or `<plugin>/<id>@<profile>`: (the agent, the profile).
pub fn split_ref(name: &str) -> (&str, Option<&str>) {
    match name.split_once('@') {
        Some((agent, profile)) if !profile.trim().is_empty() => (agent, Some(profile.trim())),
        Some((agent, _)) => (agent, None),
        None => (name, None),
    }
}

/// The settings a tab of `profile` starts with: the plugin's, with the fields the profile's card sets on top (an empty
/// text keeps the plugin's). An unknown profile (renamed, removed) is the plugin's own settings.
pub fn with_profile(decl: &AgentDecl, settings: &toml::Table, profile: Option<&str>) -> toml::Table {
    let mut out = settings.clone();
    let (Some(key), Some(name)) = (decl.profiles.as_deref(), profile) else { return out };
    let card = settings.get(key).and_then(toml::Value::as_array).into_iter().flatten().filter_map(toml::Value::as_table)
        .find(|c| c.get("name").and_then(toml::Value::as_str).map(str::trim) == Some(name));
    for (k, v) in card.into_iter().flatten() {
        let empty = match v {
            toml::Value::String(s) => s.trim().is_empty(),
            toml::Value::Array(a) => a.is_empty(),
            _ => false,
        };
        if k != "name" && !empty {
            out.insert(k.clone(), v.clone());
        }
    }
    out
}

/// The arguments the declaration's `options` add for these settings (see [`AgentDecl::options`]).
fn option_args(decl: &AgentDecl, settings: &toml::Table) -> Vec<String> {
    let mut out = Vec::new();
    for (key, args) in &decl.options {
        match settings.get(key) {
            Some(toml::Value::Boolean(true)) => out.extend(args.iter().cloned()),
            Some(toml::Value::String(s)) if !s.trim().is_empty() => out.extend(args.iter().map(|a| fill(a, settings, None))),
            Some(toml::Value::Integer(_) | toml::Value::Float(_)) => out.extend(args.iter().map(|a| fill(a, settings, None))),
            Some(toml::Value::Array(items)) => {
                for item in items.iter().filter_map(toml::Value::as_str).map(str::trim).filter(|i| !i.is_empty()) {
                    let mut one = settings.clone();
                    one.insert(key.clone(), toml::Value::String(item.to_string()));
                    out.extend(args.iter().map(|a| fill(a, &one, None)));
                }
            }
            _ => {}
        }
    }
    out
}

/// `{key}` / `{key:fallback}` filled from the settings (text values; other kinds as TOML writes them), `~/` expanded.
pub fn fill(template: &str, settings: &toml::Table, session: Option<&str>) -> String {
    let mut out = String::new();
    let mut rest = template;
    while let Some(open) = rest.find('{') {
        out.push_str(&rest[..open]);
        let Some(close) = rest[open..].find('}') else { break };
        let inner = &rest[open + 1..open + close];
        let (key, fallback) = inner.split_once(':').unwrap_or((inner, ""));
        let value = if key == "session" {
            session.unwrap_or_default().to_string()
        } else {
            match settings.get(key) {
                Some(toml::Value::String(s)) => s.trim().to_string(),
                Some(v) => v.to_string(),
                None => String::new(),
            }
        };
        out.push_str(if value.is_empty() { fallback } else { &value });
        rest = &rest[open + close + 1..];
    }
    out.push_str(rest);
    crate::pty::expand_home_words(&out)
}

/// Whether the file a session leaves exists: `session_file` filled — a `/*/` is any one folder (Claude Code's
/// `projects/*/<id>.jsonl`), a `/**/` any folders below (Codex's `sessions/YYYY/MM/DD/`), and a `*` in the file's name
/// any letters (`rollout-*-<id>.jsonl`).
pub fn has_session(pattern: &str) -> bool {
    if let Some((dir, file)) = pattern.split_once("/**/") {
        let mut stack = vec![(std::path::PathBuf::from(dir), 0)];
        while let Some((d, depth)) = stack.pop() {
            for e in std::fs::read_dir(&d).into_iter().flatten().flatten() {
                let p = e.path();
                if p.is_dir() {
                    if depth < 6 { stack.push((p, depth + 1)); }
                } else if name_matches(file, &e.file_name().to_string_lossy()) {
                    return true;
                }
            }
        }
        return false;
    }
    match pattern.split_once("/*/") {
        None => Path::new(pattern).exists(),
        Some((dir, file)) => std::fs::read_dir(dir).into_iter().flatten().flatten().any(|e| e.path().join(file).exists()),
    }
}

/// `name` against a file-name pattern whose `*`s stand for any letters.
fn name_matches(pattern: &str, name: &str) -> bool {
    let parts: Vec<&str> = pattern.split('*').collect();
    if parts.len() == 1 {
        return pattern == name;
    }
    let (first, last) = (parts[0], parts[parts.len() - 1]);
    if !name.starts_with(first) || !name.ends_with(last) || name.len() < first.len() + last.len() {
        return false;
    }
    let mut rest = &name[first.len()..name.len() - last.len()];
    for mid in &parts[1..parts.len() - 1] {
        match rest.find(mid) {
            Some(i) => rest = &rest[i + mid.len()..],
            None => return false,
        }
    }
    true
}

/// Where a tab's agent reports its current session (`session_report`): one small file per tab, in the vault's cache.
pub fn report_file(root: &Path, tab_session: &str) -> std::path::PathBuf {
    root.join(".atlas/cache/agent-sessions").join(format!("{tab_session}.json"))
}

/// The session the agent last reported for this tab, if it is a UUID it still has a transcript of.
fn reported(decl: &AgentDecl, settings: &toml::Table, report: &Path) -> Option<String> {
    let v: serde_json::Value = serde_json::from_str(&std::fs::read_to_string(report).ok()?).ok()?;
    let id = v.get("session_id")?.as_str()?.to_string();
    let file = decl.session_file.as_deref()?;
    (crate::pty::is_uuid(&id) && has_session(&fill(file, settings, Some(&id)))).then_some(id)
}

/// The agent's terminal: its command line split into program and arguments, its environment, its session arguments.
/// `report`: the tab's report file (`report_file`), for an agent that declares `session_report`.
pub fn command(decl: &AgentDecl, settings: &toml::Table, session: Option<&str>, report: Option<&Path>) -> (String, Vec<String>, Vec<(String, String)>) {
    let line = fill(&decl.command, settings, None);
    let mut words = line.split_whitespace().map(str::to_string);
    let program = words.next().unwrap_or_default();
    let mut args: Vec<String> = words.collect();
    if settings.get("mcp").and_then(toml::Value::as_bool) != Some(false) {
        args.extend(decl.mcp.iter().map(|a| fill(a, settings, None)));
    }
    args.extend(option_args(decl, settings));
    let mut env: Vec<(String, String)> = decl.env.iter().map(|(k, v)| (k.clone(), fill(v, settings, None))).filter(|(_, v)| !v.is_empty()).collect();
    if let Some(tab) = session.filter(|id| crate::pty::is_uuid(id)) {
        // the tab's id in the agent's environment: a plugin's helper finds the agent's process by it (Codex's open
        // session file, read through /proc), whatever session the agent moved to
        env.push(("ATLAS_AGENT_TAB".into(), tab.to_string()));
        // the agent's report: asked for on its command line (`session_report`), or written by its plugin's helper (Codex,
        // whose sessions are found by the session that began in the tab)
        let report = report.filter(|r| !decl.session_report.is_empty() || r.exists());
        // the conversation the agent moved this tab to, else the tab's own
        let id = report.and_then(|r| reported(decl, settings, r)).unwrap_or_else(|| tab.to_string());
        let resume = decl.session_file.as_deref().is_some_and(|f| has_session(&fill(f, settings, Some(&id))));
        let extra = if resume { &decl.resume_session } else { &decl.new_session };
        // a new session keeps the tab's id: the agent's report then names it, and nothing else may take it
        let id = if resume { id } else { tab.to_string() };
        args.extend(extra.iter().map(|a| fill(a, settings, Some(&id))));
        if let Some(r) = report {
            if let Some(dir) = r.parent() {
                let _ = crate::vault_write::mkdir(dir);
            }
            args.extend(decl.session_report.iter().cloned());
            env.push(("ATLAS_SESSION_REPORT".into(), r.to_string_lossy().into_owned()));
        }
    }
    (program, args, env)
}

/// Every agent the plugins that can run declare, with their settings: (plugin, declaration, settings).
pub fn declared(root: &Path, off: &[String]) -> Vec<(String, AgentDecl, toml::Table)> {
    let all = crate::plugins::list(root);
    all.iter()
        .filter(|p| crate::plugins::blocked(&all, off, &p.id).is_none())
        .filter_map(|p| crate::plugins::agent_parts(root, &p.id).ok().map(|(agents, settings)| (p.id.clone(), agents, settings)))
        .flat_map(|(plugin, agents, settings)| agents.into_iter().map(move |a| (plugin.clone(), a, settings.clone())))
        .collect()
}

/// The declaration a terminal names (`<plugin>/<id>`), or the first agent with that id (`claude`: a tab saved with
/// the old built-in preset finds the Claude plugin).
/// `<plugin>/<id>@<profile>`: that profile's settings ([`with_profile`]).
pub fn find(root: &Path, off: &[String], name: &str) -> Option<(AgentDecl, toml::Table)> {
    let (name, profile) = split_ref(name);
    let (plugin, id) = name.split_once('/').map_or((None, name), |(p, i)| (Some(p), i));
    declared(root, off).into_iter().find(|(p, a, _)| a.id == id && plugin.is_none_or(|w| w == p)).map(|(_, a, s)| {
        let s = with_profile(&a, &s, profile);
        (a, s)
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    fn claude() -> AgentDecl {
        toml::from_str(
            r#"id = "claude"
title = "Claude"
command = "{command:claude}"
env = { CLAUDE_CONFIG_DIR = "{account}" }
new_session = ["--session-id", "{session}"]
resume_session = ["--resume", "{session}"]
session_file = "{account:~/.claude}/projects/*/{session}.jsonl"
"#,
        )
        .unwrap()
    }

    #[test]
    fn a_profile_lays_its_card_over_the_plugins_settings_and_options_become_arguments() {
        let mut decl = claude();
        decl.profiles = Some("profiles".into());
        decl.options.insert("model".into(), vec!["--model".into(), "{model}".into()]);
        decl.options.insert("bypass".into(), vec!["--dangerously-skip-permissions".into()]);
        decl.options.insert("dirs".into(), vec!["--add-dir".into(), "{dirs}".into()]);
        let s: toml::Table = toml::from_str(
            r#"command = "claude"
model = "sonnet"
bypass = false
dirs = ["~/papers"]
[[profiles]]
name = "work"
account = "/w/.claude"
model = ""
bypass = true
dirs = ["/data", " "]
"#,
        )
        .unwrap();
        assert_eq!(split_ref("claude/claude@work"), ("claude/claude", Some("work")));
        assert_eq!(split_ref("claude/claude@"), ("claude/claude", None));
        let (_, a, env) = command(&decl, &with_profile(&decl, &s, None), None, None);
        assert_eq!(a, ["--add-dir", crate::pty::expand_home_words("~/papers").as_str(), "--model", "sonnet"], "the plugin's own: a false toggle adds nothing");
        assert!(env.is_empty());
        let work = with_profile(&decl, &s, Some("work"));
        let (_, a, env) = command(&decl, &work, None, None);
        assert_eq!(a, ["--dangerously-skip-permissions", "--add-dir", "/data", "--model", "sonnet"], "the card's; its empty model keeps the plugin's");
        assert_eq!(env, [("CLAUDE_CONFIG_DIR".to_string(), "/w/.claude".to_string())]);
        assert_eq!(with_profile(&decl, &s, Some("gone")), s, "an unknown profile: the plugin's settings");
    }

    #[test]
    fn a_declared_agent_starts_from_its_settings_and_resumes_its_own_session() {
        let t = tempfile::tempdir().unwrap();
        let id = "0b1c2d3e-4f50-4617-8293-a4b5c6d7e8f9";
        let mut s = toml::Table::new();
        let (p, a, env) = command(&claude(), &s, None, None);
        assert_eq!((p.as_str(), a.len(), env.len()), ("claude", 0, 0), "defaults; an empty account sets nothing");
        s.insert("command".into(), "claude-acc personal --x".into());
        s.insert("account".into(), t.path().to_string_lossy().into_owned().into());
        let (p, a, env) = command(&claude(), &s, Some(id), None);
        assert_eq!((p.as_str(), a), ("claude-acc", vec!["personal".to_string(), "--x".into(), "--session-id".into(), id.into()]));
        assert_eq!(env, vec![("CLAUDE_CONFIG_DIR".to_string(), t.path().to_string_lossy().into_owned()), ("ATLAS_AGENT_TAB".to_string(), id.to_string())]);
        std::fs::create_dir_all(t.path().join("projects/-home-x")).unwrap();
        std::fs::write(t.path().join(format!("projects/-home-x/{id}.jsonl")), "").unwrap();
        assert_eq!(command(&claude(), &s, Some(id), None).1[2..], ["--resume".to_string(), id.into()], "the transcript exists: resumed");
        assert_eq!(command(&claude(), &s, Some("not; a uuid"), None).1.len(), 2, "only a UUID reaches the arguments");
    }

    #[test]
    fn a_tab_follows_the_session_its_agent_moved_it_to() {
        let t = tempfile::tempdir().unwrap();
        let (tab, moved) = ("0b1c2d3e-4f50-4617-8293-a4b5c6d7e8f9", "9b41ad3f-16d6-454e-956a-8cbf0de58e52");
        let mut decl = claude();
        decl.session_report = vec!["--settings".into(), r#"{"hooks":{}}"#.into()];
        let mut s = toml::Table::new();
        s.insert("account".into(), t.path().to_string_lossy().into_owned().into());
        let report = t.path().join("cache/agent-sessions").join(format!("{tab}.json"));
        let (_, a, env) = command(&decl, &s, Some(tab), Some(&report));
        assert_eq!(a, ["--session-id", tab, "--settings", r#"{"hooks":{}}"#], "no report yet: the tab's own id; the hook passed as written");
        assert!(env.contains(&("ATLAS_SESSION_REPORT".to_string(), report.to_string_lossy().into_owned())));
        // the agent moved the conversation (/clear) and reported it; its transcript exists
        std::fs::write(&report, format!(r#"{{"session_id":"{moved}","source":"clear"}}"#)).unwrap();
        std::fs::create_dir_all(t.path().join("projects/-home-x")).unwrap();
        std::fs::write(t.path().join(format!("projects/-home-x/{moved}.jsonl")), "").unwrap();
        assert_eq!(command(&decl, &s, Some(tab), Some(&report)).1[..2], ["--resume".to_string(), moved.into()]);
        // a report naming a session with no transcript is ignored
        std::fs::write(&report, r#"{"session_id":"11111111-2222-4333-8444-555555555555"}"#).unwrap();
        assert_eq!(command(&decl, &s, Some(tab), Some(&report)).1[..2], ["--session-id".to_string(), tab.into()]);
    }

    #[test]
    fn an_agent_that_picks_its_own_ids_resumes_the_one_its_plugin_reported_and_gets_the_mcp() {
        let t = tempfile::tempdir().unwrap();
        let (tab, id) = ("0b1c2d3e-4f50-4617-8293-a4b5c6d7e8f9", "9b41ad3f-16d6-454e-956a-8cbf0de58e52");
        let decl: AgentDecl = toml::from_str(
            r#"id = "codex"
title = "Codex"
command = "{command:codex}"
resume_session = ["resume", "{session}"]
session_file = "{account:~/.codex}/sessions/**/rollout-*-{session}.jsonl"
mcp = ["-c", 'mcp_servers.atlas.command="atlas"', "-c", 'mcp_servers.atlas.args=["mcp"]']
"#,
        )
        .unwrap();
        let mut s = toml::Table::new();
        s.insert("account".into(), t.path().to_string_lossy().into_owned().into());
        let report = t.path().join("cache/agent-sessions").join(format!("{tab}.json"));
        let mcp = ["-c", r#"mcp_servers.atlas.command="atlas""#, "-c", r#"mcp_servers.atlas.args=["mcp"]"#];
        assert_eq!(command(&decl, &s, Some(tab), Some(&report)).1, mcp, "no report: a new session, with the MCP");
        std::fs::create_dir_all(report.parent().unwrap()).unwrap();
        std::fs::write(&report, format!(r#"{{"session_id":"{id}"}}"#)).unwrap();
        std::fs::create_dir_all(t.path().join("sessions/2026/12/01")).unwrap();
        std::fs::write(t.path().join(format!("sessions/2026/12/01/rollout-2026-12-01T10-00-00-{id}.jsonl")), "").unwrap();
        let (_, a, _) = command(&decl, &s, Some(tab), Some(&report));
        assert_eq!(a[4..], ["resume".to_string(), id.into()], "{a:?}");
        s.insert("mcp".into(), toml::Value::Boolean(false));
        assert_eq!(command(&decl, &s, Some(tab), Some(&report)).1, ["resume".to_string(), id.into()], "the MCP switched off");
        assert!(name_matches("rollout-*-x.jsonl", "rollout-2026-x.jsonl") && !name_matches("rollout-*-x.jsonl", "rollout-x.json"));
    }

    #[test]
    fn placeholders_take_settings_fallbacks_and_home() {
        let mut s = toml::Table::new();
        s.insert("n".into(), toml::Value::Integer(3));
        let home = crate::platform::dirs::home().unwrap();
        assert_eq!(fill("a {missing:~/x} {n} {} b", &s, None), format!("a {} 3  b", home.join("x").display()));
    }
}
