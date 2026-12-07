# Claude

Claude Code as one of Atlas's AI agents, and your Claude plan's usage in the status bar.

## What it adds

- **An agent** (`[[agent]]`): Claude Code sessions in Atlas's terminal (the terminal's "+" menu, Super+K). Each tab
  resumes its own conversation (`--session-id` / `--resume`), runs the command and account of the settings, and can
  receive the editor's selection as `@path#Lfrom-to`. Commits by Claude are recognised by their co-author line.
- **A status cell** — "Claude 42 %" — with the share of the 5-hour session limit used by the account Atlas runs Claude
  as, every limit with its reset time on hover, ⚠ from the warning level, and a notice once per window when the
  session limit passes it (remembered across restarts). A click, or **Claude: show usage**, looks again at once and opens
  the report: each account's limits as bars, red past the warning, with when each resets, the account in use first.
- **The conversation, rendered**, as the Claude tab's other face: the switch at the top of the tab (**Terminal** ·
  **Rendered**; or **Super+Alt+K** in it) shows the session as a chat — the shared agent chat (`ui/src/lib/agent-chat`,
  the same as Codex's), drawn in the tab in place of the terminal while `claude` keeps running underneath:
  - your messages as bubbles; Claude's replies as Markdown with their formulas drawn ($…$, $$…$$, \(…\), \[…\]),
    tables, code with a copy button, `[[links]]` and vault paths followed on a click;
  - its steps as one line each on a rail of dots (pulsing while running, red when failed) that opens on what was asked
    and answered — reads and searches in a row fold into one "Explored 3 files, 2 searches", edits and writes show
    their diff; thinking folded; at the end of a turn the files it changed, with the lines in and out;
  - while Claude works, a bar with Claude Code's own live status line (read off the terminal's screen, so it moves
    before the transcript does), the time since you spoke and **Stop** (Escape into the terminal); whether a turn is
    going comes from Claude Code itself: its hooks (given to each new tab with `--settings`) write each turn's events
    beside the tab — a message taken, a tool about to run, the turn over, the session ended — and the transcript says
    the rest (your message starts a turn, the `turn_duration` line ends it, an Esc's "[Request interrupted…"); the
    newer of the two wins, so a session that ended mid-turn or a background task's notice left unanswered no longer
    keeps the bar on; a message typed in the terminal while Claude works (Claude Code's own queue, which no file holds
    until the turn takes it) is read off the screen and shown waiting, with ↑ to send it now; a permission Claude asks is said there with **Yes** / **No**; the to-do list pinned while unfinished; the
    model, the context used and the permission mode in the header (a click on the mode moves to the next, as
    Shift+Tab does);
  - a prompt: Enter sends it into `claude` as one paste, Shift+Enter a new line, `/` completes Claude Code's commands
    and your own (`~/.claude/commands`, the vault's `.claude/commands`); sent while Claude works, it waits as a chip
    and goes when the turn ends.

  It follows the conversation as Claude writes it: the helper long-polls the file (answers within ~50 ms of a new
  line); Claude Code writes a reply's text when that piece is finished, the live status line covers the time between.
  A long conversation opens on its last 6 MB. Read from Claude Code's own file (`<account>/projects/<vault
  folder>/<id>.jsonl`), following the tab when /clear moved it to a new conversation; nothing is written. Outside a
  Claude tab, Super+Alt+K opens the conversation Claude wrote to last in a tab of its own, read-only.
- **The tool `usage`** (`claude_usage` through `atlas mcp`): the plan's limits in percent with their reset times, for
  the current account or, with `all = true`, every account found on this computer. No secrets in the answer.

The numbers come from the same usage endpoint Claude Code itself uses, with the account's own access token read from
its credentials file at each look; the token is never stored or sent anywhere else. Answers are cached for 90 seconds;
when a look fails, the last numbers are shown with their age.

## Settings

- **Command** (`claude`): what a session runs — `claude`, a path, or a wrapper; commands found on the machine are
  offered.
- **Account folder** (optional): a Claude Code configuration folder (`CLAUDE_CONFIG_DIR`) to run as another account;
  folders found are offered. Empty: Claude Code's own.
- **A new tab opens on** (terminal): the terminal, or the rendered conversation with its prompt. Each tab keeps the
  face last chosen in it.
- **The rendered conversation looks like** (terminal): as the agent's own terminal draws it — `>` before
  what you said, `⏺` before each reply and each tool as `Tool(what)` with the first lines of its result under it (`⎿`;
  a click shows the whole) in monospace, the prose in the app's reading font, with Markdown, formulas and tables drawn; or **chat**: bubbles and a rail of steps. The
  prompt keeps its own undo (Ctrl+Z, Ctrl+Shift+Z), which also brings back a message just sent.
- **Sessions** (each becomes Claude Code's own option when set, `options` in plugin.toml; empty: Claude Code's
  default):
  - **Model** (`--model`): an alias (opus, sonnet, haiku, fable) or a model's full name.
  - **Effort** (`--effort`): low, medium, high, xhigh, max.
  - **Permission mode** (`--permission-mode`): manual, acceptEdits, plan, auto, dontAsk, bypassPermissions.
  - **Other folders it may work in** (`--add-dir`, one per line).
  - Advanced: **Added to the system prompt** (`--append-system-prompt`), **Claude in Chrome** (`--chrome`).
- **Profiles**: more ways to start Claude, each an entry of the terminal's + menu ("Claude · work"): a name and its own
  account folder, command, model, effort, permission mode, folders and system prompt; an empty field keeps the setting
  above. A tab keeps its profile across restarts (the tab's agent is `claude/claude@work`); its rendered view reads the
  conversation from the profile's account. A renamed or removed profile's tabs start with the plugin's own settings.
- **Look every (minutes)** (2): how often the usage is asked at most; 0: only on "Claude: show usage".
- **Warn from (%)** (80).

## How it fits

No requirements. Agents reach Atlas through `atlas mcp` with a token of their own (Settings → AI agents); this plugin
is how Claude Code is started inside Atlas.

## Needs

Claude Code installed and signed in on the machine running Atlas's core. The helper is a small program of the
plugin's own (Rust, `engine/`, built into `bin/<target>/` by `engine/build.sh`): it reads Claude Code's credentials, the session hooks' cache and
the vault's conversations, outside the vault, and asks the usage endpoint through Atlas's fetch
(`net = ["api.anthropic.com"]`); the token is read at each look and sent nowhere else.

## Platforms

Linux works; the others are untested. It reads the account of the machine the core runs on, so on a served vault it
reports the server's account.

## Status

Beta. Tests: `cargo test -p atlas-claude` (accounts found by shape, their addresses, the account in use, limits from
both answer shapes). No end-to-end spec.
