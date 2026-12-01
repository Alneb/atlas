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
- **Each tab keeps its conversation.** Codex picks a session's id itself, so the helper finds the session that began in
  the tab (the first one in this vault started after the tab's program, that no other tab holds) and writes it as the
  tab's report; after a restart the tab runs `codex resume <id>`.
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
- **Read the limits every** (2 minutes) and **Warn from** (80 %): the status bar's cell.

## How it works

The helper (`engine/`, Rust: it reads Codex's files outside the vault) answers `transcript` (a piece of the tab's
rollout, from where the view stopped; a long poll answers as soon as the file grows), `conversations` and `limits`.
A rollout (`<CODEX_HOME>/sessions/YYYY/MM/DD/rollout-<time>-<uuid>.jsonl`) is read by shape: `session_meta`,
`turn_context` (the model), `response_item` (messages; reasoning summaries; `function_call` / `custom_tool_call`
`apply_patch` / `local_shell_call` / `web_search_call` and their outputs, a non-zero exit a failure), `event_msg`
(`token_count`: the context used and the limits; `turn_aborted`) and `compacted`. Codex's own context in the person's
place (`<environment_context>`, the AGENTS.md instructions) is left out. Older rollouts, items without the
`{ type, payload }` wrapper, are read too.

## Needs

The Codex CLI installed (`npm install -g @openai/codex`) and signed in (`codex login`) on the machine running Atlas's
core.

## Platforms

Linux, macOS and Windows for the helper. Untested against a real Codex: it was not installed where this was written,
so the rollout reader follows Codex's documented format and is tested on fixtures in that shape
(`engine/src/lib.rs`). Not on the phone: a terminal agent.

## Status

Beta.
