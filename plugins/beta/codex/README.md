# Codex

OpenAI's Codex CLI as one of Atlas's AI agents, at parity with the Claude plugin.

## What it adds

- **An agent** (`[[agent]]`): Codex sessions in Atlas's terminal (the terminal's "+" menu, Super+K, "New AI agent
  session"), with the command and Codex home of the settings. "Send the selection to the AI agent" types
  `@path (lines a-b)` into the Codex tab in front.
- **Atlas's tools in every session**: the MCP server (`atlas mcp`: search, notes, tasks, bases, the window…) is given
  on Codex's command line (`-c mcp_servers.atlas.…`, the agent's `mcp` in plugin.toml), with `env_vars` passing the
  tab's agent token on. Nothing to register by hand. Switch it off in the settings if you registered `atlas mcp` in
  Codex's `config.toml` yourself.
- **Each tab keeps its conversation.** Codex picks a session's id itself, so the helper finds the tab's session: on
  Linux exactly, the session file the tab's Codex has open (its process carries the tab's `ATLAS_AGENT_TAB`; read
  through /proc), which also follows `/new`; elsewhere the first session in this vault started after the tab's program
  that no other tab holds. It is written as the tab's report; after a restart the tab runs `codex resume <id>` — a
  session Codex compressed after a week (`.jsonl.zst`) included, which Codex makes plain again as it resumes it.
- **The rendered conversation** as the tab's other face: the switch at the top of a Codex tab (or Super+Alt+K, the
  command "Codex: rendered conversation ⇄ terminal") shows the session as a chat — the shared agent chat
  (`ui/src/lib/agent-chat`, the same as Claude's): your messages, Codex's answers with their formulas, its commands,
  patches as diffs, its plan, reasoning folded, the files each turn changed. Its prompt types into the running Codex
  (a message sent while it works waits and goes when the turn ends); Stop is Codex's Escape; the live status line is
  read off the terminal. Outside a Codex tab the command opens this vault's newest Codex session in a tab, read-only.
- **The plan's limits** in the status bar ("Codex 12 %", the 5-hour window; the tooltip lists each window and when it
  resets), as Codex itself writes them into its session (`token_count` events): no request is sent anywhere.

## Settings

- **Command** (`codex`): what a session runs — `codex`, a path, or a wrapper; options go here too
  (`codex --model gpt-5-codex`, `codex --full-auto`).
- **Codex home** (optional): a Codex configuration folder (`CODEX_HOME`: `config.toml`, the sign-in, sessions), to run
  as another account. Empty: `~/.codex`.
- **Give Codex Atlas's tools** (on): the MCP server on each session's command line.
- **A new tab opens on** (terminal): the terminal, or the rendered conversation with its prompt.
- **The rendered conversation looks like** (terminal): as the agent's own terminal draws it — `>` before
  what you said, `⏺` before each reply and each tool as `Tool(what)` with the first lines of its result under it (`⎿`;
  a click shows the whole) in monospace, the prose in the app's reading font, with Markdown, formulas and tables drawn; or **chat**: bubbles and a rail of steps. The
  prompt keeps its own undo (Ctrl+Z, Ctrl+Shift+Z), which also brings back a message just sent.
- **Sessions** (each becomes Codex's own option when set, `options` in plugin.toml, given before `resume`; empty:
  config.toml's): **Model** (`-m`), **Reasoning effort** (`-c model_reasoning_effort=…`: minimal … xhigh), **Asks before
  acting** (`-a`: on-request, never), **Sandbox** (`-s`: read-only, workspace-write, danger-full-access), **Web search**
  (`--search`), **Other folders it may write** (`--add-dir`), and (advanced) a **config.toml profile** (`-p`).
- **Profiles**: more ways to start Codex, each an entry of the terminal's + menu ("Codex · work"): a name and its own
  Codex home (another account: its sign-in, config and sessions), command, model, effort, approvals, sandbox, folders;
  an empty field keeps the setting above. The status bar's cell reads the limits of each profile's home (the tooltip
  lists them, the cell shows the fullest 5-hour window).
- **Read the limits every** (2 minutes) and **Warn from** (80 %): the status bar's cell.

## How it works

The helper (`engine/`, Rust: it reads Codex's files outside the vault) answers `transcript` (a piece of the tab's
rollout, from where the view stopped; a long poll answers as soon as the file grows), `conversations` and `limits`.
A rollout (`<CODEX_HOME>/sessions/YYYY/MM/DD/rollout-<time>-<uuid>.jsonl`) is read by shape: `session_meta`,
`turn_context` (the model and its effort, the approval policy), `response_item` (messages; reasoning summaries;
`function_call` (`exec_command`, `shell`) / `custom_tool_call` `apply_patch` / `local_shell_call` / `web_search_call` and
their outputs — plain text under Codex's header, `Exit code: N` or `Process exited with code N`, a non-zero code a
failure; older ones JSON with `metadata.exit_code`), `event_msg` (`task_started` / `task_complete` / `turn_aborted`:
whether a turn is going, exactly; `token_count`: the context used and the limits, with the plan and its credits) and
`compacted`. A reverted thread's file (`rollout-<time>-<id>_<rollout>.jsonl`) is read as its thread's. Codex's own context in the person's
place (`<environment_context>`, the AGENTS.md instructions) is left out. Older rollouts, items without the
`{ type, payload }` wrapper, are read too.

## Needs

The Codex CLI installed (`npm install -g @openai/codex`) and signed in (`codex login`) on the machine running Atlas's
core.

## Platforms

Linux, macOS and Windows for the helper (finding a tab's session exactly needs Linux's /proc; elsewhere by its start
time). Not yet run against a real Codex: the rollout reader follows Codex's own source (its `protocol` crate: the
rollout lines, the persisted events, the tools' output text) and is tested on fixtures in that shape
(`engine/src/lib.rs`). Not on the phone: a terminal agent.

## Status

Beta.
