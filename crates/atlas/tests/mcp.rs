//! `atlas mcp` speaks JSON-RPC on stdio; file tools work without the window, UI tools fail loudly.
use serde_json::{json, Value};
use std::io::{BufRead, Read, Write};
use std::process::{Command, Stdio};

/// Talks to `atlas mcp` the way an agent's client does: each request waits for its reply before the next goes (the
/// server runs requests side by side, so replies to requests sent together may come in any order).
fn session(ws: &std::path::Path, msgs: &[Value]) -> Vec<Value> {
    let mut child = Command::new(env!("CARGO_BIN_EXE_atlas"))
        .arg("--workspace")
        .arg(ws)
        .arg("mcp")
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .spawn()
        .unwrap();
    let mut stdin = child.stdin.take().unwrap();
    let mut stdout = std::io::BufReader::new(child.stdout.take().unwrap());
    let mut replies = Vec::new();
    for m in msgs {
        writeln!(stdin, "{m}").unwrap();
        stdin.flush().unwrap();
        if m.get("id").is_some() {
            let mut line = String::new();
            stdout.read_line(&mut line).unwrap();
            let r: Value = serde_json::from_str(&line).unwrap_or_else(|e| panic!("{e}: {line:?}"));
            assert_eq!(r["id"], m["id"], "a reply to another request: {r}");
            replies.push(r);
        }
    }
    drop(stdin); // EOF ends the server
    let mut rest = String::new();
    stdout.read_to_string(&mut rest).unwrap();
    assert!(rest.trim().is_empty(), "replies nobody asked for: {rest}");
    assert!(child.wait().unwrap().success());
    replies
}

fn call(id: u32, name: &str, args: Value) -> Value {
    json!({"jsonrpc": "2.0", "id": id, "method": "tools/call", "params": {"name": name, "arguments": args}})
}

#[test]
fn handshake_tools_and_offline_calls() {
    let d = tempfile::tempdir().unwrap();
    std::fs::write(d.path().join("FOCUS.md"), "# Focus\nMott transition\n").unwrap();
    std::fs::write(d.path().join("hubbard.md"), "the Hubbard model at half filling\n").unwrap();
    let replies = session(
        d.path(),
        &[
            json!({"jsonrpc": "2.0", "id": 1, "method": "initialize", "params": {"protocolVersion": "2025-06-18", "capabilities": {}, "clientInfo": {"name": "t", "version": "0"}}}),
            json!({"jsonrpc": "2.0", "method": "notifications/initialized"}),
            json!({"jsonrpc": "2.0", "id": 2, "method": "tools/list"}),
            call(3, "atlas_capture", json!({"text": "IDEA: try the cumulant periodization"})),
            call(4, "atlas_today", json!({})),
            call(5, "atlas_search", json!({"query": "half filling"})),
            call(6, "atlas_context", json!({})),
            json!({"jsonrpc": "2.0", "id": 7, "method": "bogus"}),
        ],
    );
    assert_eq!(replies.len(), 7, "the notification gets no reply: {replies:?}");
    assert_eq!(replies[0]["result"]["serverInfo"]["name"], "atlas");
    let names: Vec<&str> = replies[1]["result"]["tools"].as_array().unwrap().iter().map(|t| t["name"].as_str().unwrap()).collect();
    assert!(names.contains(&"atlas_context") && names.contains(&"atlas_open") && names.contains(&"atlas_tasks") && names.len() == 30, "{names:?}");
    assert!(replies[2]["result"]["isError"].is_null(), "{}", replies[2]);
    let today = replies[3]["result"]["content"][0]["text"].as_str().unwrap();
    assert!(today.contains("cumulant periodization") && today.contains("Mott transition"), "{today}");
    assert!(replies[4]["result"]["content"][0]["text"].as_str().unwrap().contains("hubbard.md"));
    assert_eq!(replies[5]["result"]["isError"], true, "context needs the window");
    assert_eq!(replies[6]["error"]["code"], -32601);
}

#[test]
fn tasks_are_listed_filtered_and_ticked_through_the_one_tick() {
    let d = tempfile::tempdir().unwrap();
    std::fs::write(d.path().join("plan.md"), "# Plan\n- [ ] write the DMFT section #thesis 📅 2026-11-10\n- [ ] buy milk\n- [x] old one ✅ 2026-11-01\n").unwrap();
    let text = |r: &Value| serde_json::from_str::<Value>(r["result"]["content"][0]["text"].as_str().unwrap()).unwrap();
    let replies = session(
        d.path(),
        &[
            call(1, "atlas_tasks", json!({})),
            call(2, "atlas_tasks", json!({"query": "#thesis", "due_by": "2026-11-30"})),
            call(3, "atlas_tasks", json!({"status": "done"})),
            call(4, "atlas_task_done", json!({"path": "plan.md", "line": 2, "text": "write the DMFT section"})),
            call(5, "atlas_task_done", json!({"path": "plan.md", "line": 3, "text": "something else"})),
            call(6, "atlas_tasks", json!({"due_by": "soon"})),
        ],
    );
    let open = text(&replies[0]);
    assert_eq!(open["tasks"].as_array().unwrap().len(), 2, "{open}");
    let thesis = text(&replies[1]);
    assert_eq!(thesis["tasks"].as_array().unwrap().len(), 1, "{thesis}");
    assert_eq!((thesis["tasks"][0]["due"].as_str(), thesis["tasks"][0]["line"].as_u64()), (Some("2026-11-10"), Some(2)));
    assert_eq!(text(&replies[2])["tasks"].as_array().unwrap().len(), 1);
    assert!(replies[3]["result"]["isError"].is_null(), "{}", replies[3]);
    assert!(std::fs::read_to_string(d.path().join("plan.md")).unwrap().contains("- [x] write the DMFT section"), "ticked in the file");
    assert_eq!(replies[4]["result"]["isError"], true, "a line that changed is refused");
    assert_eq!(replies[5]["result"]["isError"], true, "a bad day is said");
}

#[test]
fn notes_from_the_vaults_templates_and_never_over_an_existing_one() {
    let d = tempfile::tempdir().unwrap();
    std::fs::create_dir_all(d.path().join("templates")).unwrap();
    std::fs::write(d.path().join("templates/literature.md"), "---\ntype: Literature\ncreated: {{date}}\nsources:\ncreate_in: notes/papers\n---\n# {{title}}\n").unwrap();
    let new = |id, path: &str| call(id, "atlas_new_note", json!({"path": path, "template": "literature", "fields": {"sources": ["[[koch2008sum]]"]}, "text": "## What it says"}));
    let replies = session(
        d.path(),
        &[
            json!({"jsonrpc": "2.0", "id": 1, "method": "tools/list"}),
            call(2, "atlas_templates", json!({})),
            new(3, "notes/papers/Sum rules"),
            new(4, "notes/papers/Sum rules.md"),
            call(5, "atlas_new_note", json!({"path": "notes/x.md", "fields": "type=idea"})),
        ],
    );
    let names: Vec<&str> = replies[0]["result"]["tools"].as_array().unwrap().iter().map(|t| t["name"].as_str().unwrap()).collect();
    assert!(names.contains(&"atlas_new_note") && names.contains(&"atlas_templates"), "{names:?}");
    let text = |i: usize| replies[i]["result"]["content"][0]["text"].as_str().unwrap().to_string();
    let templates: Value = serde_json::from_str(&text(1)).unwrap();
    assert_eq!(templates, json!([{"name": "literature", "default": false, "path": "templates/literature.md", "folder": "notes/papers", "properties": ["type", "created", "sources"], "prompts": [], "applies": ["the note of any file (the literature template)"], "asks": []}]));
    let made: Value = serde_json::from_str(&text(2)).unwrap();
    assert_eq!(made["path"], "notes/papers/Sum rules.md");
    let note = std::fs::read_to_string(d.path().join("notes/papers/Sum rules.md")).unwrap();
    assert!(note.starts_with("---\ntype: Literature\ncreated: 20") && note.contains("sources:\n  - '[[koch2008sum]]'\n---\n# Sum rules\n## What it says\n"), "{note}");
    assert_eq!(replies[3]["result"]["isError"], true, "the same path again is refused");
    assert!(text(3).contains("already exists"), "{}", text(3));
    assert_eq!(std::fs::read_to_string(d.path().join("notes/papers/Sum rules.md")).unwrap(), note, "and the note is untouched");
    assert_eq!(replies[4]["result"]["isError"], true, "fields must be an object");
    assert!(!d.path().join("notes/x.md").exists());
}

#[test]
fn a_plugins_word_to_agents_is_in_the_instructions_while_it_is_on() {
    let d = tempfile::tempdir().unwrap();
    for (id, words) in [("remote", "For a command on a host, use remote_run, never ssh in your own shell."), ("quiet", "Never shown: switched off.")] {
        std::fs::create_dir_all(d.path().join(format!(".atlas/plugins/{id}"))).unwrap();
        std::fs::write(d.path().join(format!(".atlas/plugins/{id}/plugin.toml")), format!("title = \"{id}\"\nfor_agents = \"{words}\"\n")).unwrap();
    }
    std::fs::write(d.path().join(".atlas/config.toml"), "[plugins]\noff = [\"quiet\"]\n").unwrap();
    let init = json!({"jsonrpc": "2.0", "id": 1, "method": "initialize", "params": {"protocolVersion": "2025-06-18", "capabilities": {}, "clientInfo": {"name": "t", "version": "0"}}});
    let text = session(d.path(), &[init])[0]["result"]["instructions"].as_str().unwrap().to_string();
    assert!(text.contains("- [plugin remote] For a command on a host, use remote_run, never ssh in your own shell."), "{text}");
    assert!(!text.contains("Never shown"), "{text}");
}

/// The vault's structure as Atlas reads it (links, tags, properties, Bases, views, sync) works without the window; the
/// window's commands need it, and say so.
#[test]
fn the_vaults_structure_is_read_and_a_property_set_without_the_window() {
    let d = tempfile::tempdir().unwrap();
    std::fs::write(d.path().join("mott.md"), "---\nstatus: draft\n---\n# Mott\nSee [[hubbard]]. #physics\n- [ ] write it up 📅 2026-12-01\n").unwrap();
    std::fs::write(d.path().join("hubbard.md"), "# Hubbard\n#physics #model\n").unwrap();
    let replies = session(
        d.path(),
        &[
            call(1, "atlas_backlinks", json!({"path": "hubbard.md"})),
            call(2, "atlas_tags", json!({})),
            call(3, "atlas_set_property", json!({"path": "hubbard.md", "key": "status", "value": "done"})),
            call(4, "atlas_properties", json!({})),
            call(5, "atlas_base", json!({"src": "views:\n  - type: table\n    name: All\n"})),
            call(6, "atlas_view", json!({"src": "from: tasks\n", "path": "mott.md"})),
            call(7, "atlas_sync", json!({})),
            call(8, "atlas_ui_commands", json!({})),
            call(9, "atlas_ui_command", json!({"id": "ui.theme"})),
            call(10, "atlas_base", json!({})),
            call(11, "atlas_set_property", json!({"path": "hubbard.md", "key": "# no", "value": 1})),
        ],
    );
    let text = |i: usize| replies[i]["result"]["content"][0]["text"].as_str().unwrap().to_string();
    let ok = |i: usize| -> Value {
        assert!(replies[i]["result"]["isError"].is_null(), "{}", replies[i]);
        serde_json::from_str(&text(i)).unwrap()
    };
    assert_eq!(ok(0)["links"][0]["source"], "mott.md", "{}", text(0));
    let tags = ok(1);
    assert!(tags.as_array().unwrap().iter().any(|t| t["tag"] == "physics" && t["notes"] == 2), "{tags}");
    ok(2);
    assert!(std::fs::read_to_string(d.path().join("hubbard.md")).unwrap().starts_with("---\nstatus: done\n---\n# Hubbard\n"));
    assert!(text(3).contains("status"), "{}", text(3));
    let base = ok(4);
    assert_eq!(base["views"][0]["rows"].as_array().map(Vec::len), Some(2), "{base}");
    let view = ok(5);
    assert!(view["rows"].as_array().unwrap().iter().any(|r| r["path"] == "mott.md"), "{view}");
    assert!(ok(6)["state"].is_object(), "{}", text(6));
    for i in [7, 8] {
        assert_eq!(replies[i]["result"]["isError"], true, "the window's commands need the window: {}", replies[i]);
        assert!(text(i).contains("not running"), "{}", text(i));
    }
    assert_eq!(replies[9]["result"]["isError"], true, "a base needs a file or its text");
    assert_eq!(replies[10]["result"]["isError"], true, "not a property name");
}

/// Captures triaged, a note moved with its links, the settings read — the core's own functions, without the window; the
/// notices are the running Atlas's, and say so without it.
#[test]
fn captures_are_triaged_a_move_takes_its_links_and_the_settings_are_read() {
    let d = tempfile::tempdir().unwrap();
    let log = "notes/log/2026-11-15.md";
    std::fs::create_dir_all(d.path().join("notes/log")).unwrap();
    std::fs::write(d.path().join(log), "# Saturday\n\n- 09:12 read the Hubbard paper\n- 10:00 buy milk\n").unwrap();
    std::fs::create_dir_all(d.path().join(".atlas")).unwrap();
    std::fs::write(d.path().join(".atlas/config.toml"), "[editor]\nminimap = true\n").unwrap();
    let triage = |id, line: u32, source: &str, action: &str, note: Option<&str>| call(id, "atlas_triage", json!({"path": log, "line": line, "source": source, "action": action, "note": note}));
    let replies = session(
        d.path(),
        &[
            call(1, "atlas_captures", json!({})),
            triage(2, 3, "- 09:12 read the Hubbard paper", "file", Some("notes/Hubbard")),
            triage(3, 4, "- 10:00 buy milk", "delete", None),
            triage(4, 3, "- 09:12 read the Hubbard paper", "dismiss", None),
            triage(5, 3, "- 09:12 read the Hubbard paper → [[Hubbard]]", "file", None),
            call(6, "atlas_move", json!({"from": "notes/Hubbard.md", "to": "physics/Hubbard model.md"})),
            call(7, "atlas_move", json!({"from": "physics/Hubbard model.md", "to": log})),
            call(8, "atlas_settings", json!({"section": "editor"})),
            call(9, "atlas_settings", json!({"section": "nope"})),
            call(10, "atlas_settings", json!({})),
            call(11, "atlas_notices", json!({})),
            call(12, "atlas_notice_withdraw", json!({"id": "mail:inbox"})),
        ],
    );
    let text = |i: usize| replies[i]["result"]["content"][0]["text"].as_str().unwrap().to_string();
    let ok = |i: usize| -> Value {
        assert!(replies[i]["result"]["isError"].is_null(), "{}", replies[i]);
        serde_json::from_str(&text(i)).unwrap()
    };
    let read = |p: &str| std::fs::read_to_string(d.path().join(p)).unwrap_or_default();
    let listed = ok(0);
    assert_eq!(listed["open"], 2, "{listed}");
    assert!(listed["items"].as_array().unwrap().iter().any(|c| c["source"] == "- 09:12 read the Hubbard paper" && c["line"] == 3), "{listed}");
    // the files are read after the whole session: the filed note has moved by then (call 6), its link with it
    ok(1);
    ok(2);
    assert_eq!(read("physics/Hubbard model.md"), "# Hubbard\n\n- read the Hubbard paper ([[2026-11-15]])\n", "filed into the note made for it");
    assert!(!d.path().join("notes/Hubbard.md").exists(), "and moved");
    assert_eq!(read(log), "# Saturday\n\n- 09:12 read the Hubbard paper → [[Hubbard model]]\n", "linked, the link following the move, and the deleted one gone");
    let trash = walk(&d.path().join(".atlas/trash"));
    assert!(trash.iter().any(|p| std::fs::read_to_string(p).unwrap() == "- 10:00 buy milk\n"), "the deleted capture kept in the trash: {trash:?}");
    assert_eq!(replies[3]["result"]["isError"], true, "a line changed since it was listed is refused");
    assert!(text(4).contains("need `note`"), "{}", text(4));
    let moved = ok(5);
    assert_eq!(moved["links"], 1, "{moved}");
    assert_eq!(replies[6]["result"]["isError"], true, "never over an existing file");
    assert!(read(log).starts_with("# Saturday"), "and that file untouched");
    let editor = ok(7);
    assert_eq!((editor["path"].as_str(), editor["settings"]["editor"]["minimap"].as_bool()), (Some(".atlas/config.toml"), Some(true)), "{editor}");
    assert!(text(8).contains("notifications"), "the sections are named: {}", text(8));
    let all = ok(9);
    assert!(all["settings"]["log_dir"].is_string() && all["settings"]["notifications"].is_object(), "merged with the defaults: {all}");
    for i in [10, 11] {
        assert_eq!(replies[i]["result"]["isError"], true, "the notices are the running Atlas's: {}", replies[i]);
        assert!(text(i).contains("not running"), "{}", text(i));
    }
}

/// A plugin tool called through `atlas mcp` with no window: its helper starts in this process, in the session's local
/// task on the multi-threaded runtime. Starting the helper must not call `block_in_place` there (it panics).
#[test]
fn plugin_tools_run_through_mcp() {
    let d = tempfile::tempdir().unwrap();
    let p = d.path().join(".atlas/plugins/demo");
    std::fs::create_dir_all(&p).unwrap();
    std::fs::write(
        p.join("plugin.toml"),
        "title = \"Demo\"\n\n[helper]\njs = \"helper.js\"\n\n[[tool]]\nname = \"echo\"\ndescription = \"Echo the text\"\ninput = { text = \"string\" }\n",
    )
    .unwrap();
    std::fs::write(p.join("helper.js"), "atlas.method(\"echo\", (p) => ({ got: p.text }));").unwrap();
    let replies = session(
        d.path(),
        &[
            json!({"jsonrpc": "2.0", "id": 1, "method": "tools/list"}),
            call(2, "demo_echo", json!({"text": "hello"})),
        ],
    );
    let names: Vec<&str> = replies[0]["result"]["tools"].as_array().unwrap().iter().map(|t| t["name"].as_str().unwrap()).collect();
    assert!(names.contains(&"demo_echo"), "{names:?}");
    assert!(replies[1]["result"]["isError"].is_null(), "{}", replies[1]);
    let answer: Value = serde_json::from_str(replies[1]["result"]["content"][0]["text"].as_str().unwrap()).unwrap();
    assert_eq!(answer, json!({"got": "hello"}));
}

/// The window is found by the core's authenticated identity (workspace root + nonce), not by the pid in `server.json`:
/// a PID namespace hides the window's pid from the MCP client while its loopback server stays reachable.
#[tokio::test(flavor = "multi_thread", worker_threads = 2)]
async fn window_tools_reach_a_server_whose_pid_is_not_visible() {
    let d = tempfile::tempdir().unwrap();
    std::fs::write(d.path().join("note.md"), "# Note\n").unwrap();
    let srv = atlas_core::server::serve_on(
        d.path().to_path_buf(),
        atlas_core::server::Listen::Local(0, atlas_core::local_lock::Lock::Open),
    )
    .await
    .unwrap();
    let sf_path = d.path().join(".atlas/cache/server.json");
    let mut sf: Value = serde_json::from_str(&std::fs::read_to_string(&sf_path).unwrap()).unwrap();
    assert!(sf["nonce"].as_str().is_some_and(|n| !n.is_empty()), "the file carries a per-run nonce: {sf}");
    sf["pid"] = json!(u32::MAX - 7); // the host's pid is not visible in the client's PID namespace
    std::fs::write(&sf_path, serde_json::to_string(&sf).unwrap()).unwrap();
    reqwest::Client::builder()
        .no_proxy()
        .build()
        .unwrap()
        .put(format!("http://127.0.0.1:{}/api/ui/state", srv.port()))
        .header("x-atlas", "1")
        .json(&json!({"active": {"kind": "editor", "path": "note.md"}, "open": [], "commands": [{"id": "ui.theme", "title": "Toggle theme"}]}))
        .send()
        .await
        .unwrap()
        .error_for_status()
        .unwrap();
    let replies = session(
        d.path(),
        &[
            call(1, "atlas_context", json!({})),
            call(2, "atlas_ui_commands", json!({})),
        ],
    );
    let text = |i: usize| replies[i]["result"]["content"][0]["text"].as_str().unwrap().to_string();
    for i in [0, 1] {
        assert!(replies[i]["result"]["isError"].is_null(), "{}", replies[i]);
    }
    let context: Value = serde_json::from_str(&text(0)).unwrap();
    assert_eq!(context["active"]["path"], "note.md", "{context}");
    let commands: Value = serde_json::from_str(&text(1)).unwrap();
    assert!(commands["commands"].as_array().unwrap().iter().any(|c| c["id"] == "ui.theme"), "{commands}");
    srv.shutdown().await.unwrap();
}

fn walk(dir: &std::path::Path) -> Vec<std::path::PathBuf> {
    let mut out = vec![];
    for e in std::fs::read_dir(dir).into_iter().flatten().flatten() {
        if e.path().is_dir() {
            out.extend(walk(&e.path()))
        } else {
            out.push(e.path())
        }
    }
    out
}

#[test]
fn requests_sent_together_are_all_answered_and_a_bad_line_does_not_end_the_session() {
    let d = tempfile::tempdir().unwrap();
    std::fs::write(d.path().join("a.md"), "alpha\n").unwrap();
    let mut child = Command::new(env!("CARGO_BIN_EXE_atlas")).arg("--workspace").arg(d.path()).arg("mcp").stdin(Stdio::piped()).stdout(Stdio::piped()).spawn().unwrap();
    let mut stdin = child.stdin.take().unwrap();
    let mut stdout = std::io::BufReader::new(child.stdout.take().unwrap());
    // sent together and answered by id, whatever the order; a parse error is answered too, and the session goes on
    for m in [
        json!({"jsonrpc": "2.0", "id": 1, "method": "initialize", "params": {"protocolVersion": "2025-06-18", "capabilities": {}, "clientInfo": {"name": "t", "version": "0"}}}),
        json!({"jsonrpc": "2.0", "id": 2, "method": "ping"}),
        call(3, "atlas_search", json!({"query": "alpha"})),
    ] {
        writeln!(stdin, "{m}").unwrap();
    }
    stdin.write_all(b"\xff not json\n").unwrap();
    writeln!(stdin, "{}", json!({"jsonrpc": "2.0", "id": 4, "method": "ping"})).unwrap();
    stdin.flush().unwrap();
    let mut ids = Vec::new();
    for _ in 0..5 {
        let mut line = String::new();
        stdout.read_line(&mut line).unwrap();
        let r: Value = serde_json::from_str(&line).unwrap();
        ids.push(r["id"].clone());
    }
    for id in [json!(1), json!(2), json!(3), json!(4), Value::Null] {
        assert!(ids.contains(&id), "{id} not answered: {ids:?}");
    }
    // a cancellation for a request not running is ignored; EOF then ends the server cleanly
    writeln!(stdin, "{}", json!({"jsonrpc": "2.0", "method": "notifications/cancelled", "params": {"requestId": 99}})).unwrap();
    drop(stdin);
    let mut rest = String::new();
    stdout.read_to_string(&mut rest).unwrap();
    assert!(rest.trim().is_empty(), "{rest}");
    assert!(child.wait().unwrap().success());
}
