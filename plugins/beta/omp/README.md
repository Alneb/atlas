# omp

[omp](https://github.com/can1357/oh-my-pi) (oh-my-pi) as one of Atlas's AI agents: its sessions in the terminal, their
conversation rendered with live controls, and what omp spends in the status bar.

The Claude and Codex plugins see their agents from outside: they read the transcript and the terminal's screen, and
they type keys. omp is open and loads extensions, so this plugin also runs a small **bridge inside omp**
(`extension/atlas.ts`). The bridge says what omp is doing, and it takes commands.

## What it adds

- **An agent** (`[[agent]]`): omp sessions in Atlas's terminal (the "+" menu, Super+K). Each tab keeps its own
  conversation. omp chooses a session's id itself, and the bridge writes it to the tab's report as soon as omp starts
  a session (and again after `/new`, a resume or a branch). After a restart, Atlas resumes that session with
  `--resume <id>`. "Send the selection to the AI agent" types `@path (lines a-b)`. Atlas's tools reach omp through the
  vault's `.mcp.json`, which omp reads as Claude Code does.
- **The conversation, rendered**, as the tab's other face (the switch at the top of the tab, or Super+Alt+K). It is
  the shared agent chat (`ui/src/lib/agent-chat`) that the Claude and Codex plugins use, plus what the bridge makes
  possible:
  - **The working bar follows omp's own events**, not the screen: "Thinking…", "Writing…", the tool's own intent
    ("Reading the build script"), "Compacting the conversation…", "Retrying (2)…". The clock starts when the turn
    starts.
  - **Header controls:** a **model menu** (the models omp may use, switched live with `setModel`), a **thinking
    menu** (off … max, auto), and **Compact**. The header also shows the session's title (omp names its sessions),
    what the conversation has cost so far (sub-agents included), the model with its thinking level, and the context
    used.
  - **Each step carries omp's intent**, its one-line reason, beside the command or file.
  - **omp's questions are shown as cards**: omp's `ask` carries its question as an HTML form (`<fieldset>`/`<legend>`,
    radio and checkbox `<label>`s, selects, free fields), parsed into cards (`ui/src/ask-form.ts`) with the recommended
    option labelled. The answer is given in omp's own ask dialog — an animated, multi-card picker in its TUI — not
    typed in by the view (that dialog is omp's, tested and live; simulating its keys across its modes is not reliable);
    a button takes you there. Once omp reports the answer, the chosen option (matched by the form field's value) is
    marked on the cards.
  - **Each turn ends with what it cost:** "7 requests · $0.0031 · 96% from cache · 2.1k written".
  - **Prompts go to omp itself** (`sendUserMessage`). A prompt sent while omp works is queued by omp as a follow-up.
    No waiting chip and no pasting into the TUI. A `/command` is still typed into the terminal, because it is the
    TUI's to run.
  - A compaction shows as one folded line with its method and the tokens before and after.

  Without the bridge (an omp started outside Atlas, or a tab opened before the plugin was installed), the view works
  as the Codex one does: the screen's status line, and prompts typed into the terminal.
- **A status cell**, "omp $0.42", with what omp spent today. Its tooltip holds the last 7 and 31 days and the models
  that cost most. A click opens the **spend report**: the last 14 days as bars, the totals, and the spend by model.
  With a **daily budget** set, the cell is marked ⚠ and a notice comes once a day when the budget is passed. The
  numbers come from the cost omp writes with every request (side requests such as titles included), so no provider is
  asked.
- **The tool `spend`** (`omp_spend` through `atlas mcp`): today (UTC), the last 7 and 30 days, and the spend by model,
  in USD.

## Settings

- **Command** (`omp`): what a session runs: `omp`, a path, or a wrapper.
- **Agent folder** (optional): omp's configuration folder (`PI_CODING_AGENT_DIR`), to run a second setup side by
  side. Empty: `~/.omp/agent`.
- **A new tab opens on** (terminal): the terminal, or the rendered conversation.
- **Sessions** (each becomes omp's own option when set; empty: config.yml's):
  - **Model** (`--model`)
  - **Thinking** (`--thinking`)
  - **Asks before acting** (`--approval-mode`)
  - **Model preset** (`--preset`)
  - **Other folders** (`--add-dir`)
  - **Warn at / Stop at (USD)** (`--warn-cost` / `--max-cost`)
  - Advanced: **Added to the system prompt** (`--append-system-prompt`), **Advisor** (`--advisor`)
- **Profiles**: more entries of the + menu ("omp · deep"). Each has its own folder, model, thinking, approvals and
  cost limit. An empty field keeps the setting above.
- **Read the spend every (minutes)** (2), **Daily budget (USD)** (0: none).

## How it fits

- **The bridge.** `session_report` puts `--hook .atlas/plugins/omp/extension/atlas.ts` on omp's command line. The
  terminal starts in the vault, where the plugin is installed. With `$ATLAS_SESSION_REPORT` set, the bridge:
  - writes the tab's report, `.atlas/cache/agent-sessions/<tab>.json`, again at each event (at most every 120 ms). The
    report holds `session_id`, `file`, `pid`, `live`, `model`, `thinking`, `models`, `context`, `cost` and `title`.
  - reads commands from `<tab>.ctl`, one JSON line each: `prompt`, `model`, `thinking`, `compact` and `abort`.

  Without that variable, the bridge does nothing.
- **The helper** (Rust, `engine/`, built into `bin/<target>/omp` by `engine/build.sh`) reads omp's own files outside
  the vault. A JavaScript helper cannot. Its calls:
  - `transcript` reads a session in pieces, long-polled. It wakes when the file grows or the bridge's report changes.
    omp rewrites a session in place when it compacts, so a read that no longer starts after a line's end begins again.
  - `conversations` lists this vault's sessions, by the folder in each session's header.
  - `control` appends a command for the bridge. It is refused when no bridge runs in the tab.
  - `spend` sums each request's cost by hour and by model. It keeps the sums per file and reads only what was added
    since the last look.

## Needs

omp installed and signed in to a provider (`omp login`) on the machine running Atlas's core.

## Platforms

Linux works. macOS is untested. Whether a bridge still runs is read from `/proc` where there is one; elsewhere, from
the report's age. Not on the phone: a terminal agent.

## Status

Beta. Tests: `cargo test -p atlas-omp` (a session read into the chat's entries, with model, title, intents and
per-request usage; a rewritten file read again; the tab's session from its report; the spend summed once). The bridge
was tried against omp 19.4: report, live state, and a thinking-level command taking effect mid-turn.
