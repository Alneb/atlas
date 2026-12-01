# What Atlas does

The full tour. The [README](../README.md) has the short one.

## The idea

- **Everything is a file.** A vault is a folder. Notes are Markdown; papers, mail, drawings, runs and tables are files
  too. Atlas keeps its own settings, pages and plugins in one `.atlas/` folder. Nothing lives only in a database or on
  a server, and the vault stays readable in Obsidian.
- **Everything can be linked.** Anything that is not Markdown gets a *companion note*, made for you: the thing's
  metadata as properties and a block that shows the thing itself. You link it with `[[wikilinks]]`, search it, tag it
  and list it in Bases like any note. Citing a paper is linking to its note.
- **Integrations are plugins.** Mail, calendars, the catalogue, file servers, finance and AI agents are plugins. The
  core stays generic: files, blocks, search, the settings form, terminals, and one MCP server any agent can use
  ([docs/PHILOSOPHY.md](PHILOSOPHY.md)).
- **Automation proposes, you decide.** Nothing irreversible happens without a yes, deleted things go to
  `.atlas/trash/`, and long jobs say what they are doing.

## What it does

**Writing and thinking**
- **Notes** with live preview: wikilinks, embeds, callouts, LaTeX with snippets, footnotes. Bases tables and cards
  read Obsidian's `.base` files. Tasks follow the Tasks plugin's format (priorities, dates, repeats). Templates and
  inline expressions.
- **A Today page and a daily log.** Captures land there as one line each, from any device.
- **Pages of blocks** you arrange by hand: a home screen, an inbox, a dashboard. The left bar is one too.
- **Tables**: CSV, TSV and Excel files open as a spreadsheet — edit cells, formulas, filters, sorting, groups with
  sub-totals, plots. Named views are kept in the file's note and can be embedded anywhere (`![[x.csv#view=Name]]`).
- **Drawings**: Excalidraw files with their own note. On a pen tablet a stroke becomes the shape it was meant as.

**Reading and research**
- **The Library page**: one page, one tab per library the vault has — References (papers, books, theses), Drawings,
  and those the plugins add (films and series, music, books, comics, audiobooks…). Search, sort, groups and tags at
  the side, a list or covers, the selected item's details and actions at the right. It is the Catalog plugin's page.
- **References**: one folder and one note per paper, added by DOI or arXiv id with its metadata and open-access PDF,
  a `refs.bib` kept current, the Zotero browser extension answered, citations as `[[citekey]]`.
- **PDFs** rendered by PDFium (pdf.js as a backup). Highlights, underlines and ink live in the PDF's note; the PDF
  itself is never rewritten.
- **A catalogue** of what you read, watch and listen to: a pasted link, ISBN or IMDb id is recognised, looked up in the
  source plugins (TMDB, Open Library, MusicBrainz, AniList, Wikipedia, YouTube, Audiobookshelf…) and filed as a note
  of its kind; Linkwarden and download services can be told about it.
- **Readers** for EPUB books and comics (also natively on Android and e-ink), and an offline Wikipedia through
  kiwix-serve.

**Communication and life admin**
- **Mail**: a full client with a Rust engine (IMAP, SMTP, OAuth sign-in), three panes, Gmail's keys, rules, remote
  images blocked by default. The server is the store; a mail becomes a note only when you save it.
- **Calendars and contacts**: CalDAV and CardDAV servers, Google, Outlook / Microsoft 365, and **local calendars kept as
  `.ics` files in the vault** (no server needed). Several accounts, invitations answered from the mail, instant
  updates by push, reminders as notifications. Your dated tasks are on the calendar too: tick, time-block or delete
  them there.
- **Finance**: a plain-text journal of your own, booked investment lots, bank-balance assertions, statement imports
  and bank feeds, a baseline budget.
- **Notifications**: your server's ntfy / Apprise messages filed as notes, and messages to your phone.

**Code and machines**
- **Code**: language servers, find and replace, formatting, problems, Run and Test buttons, git changes in the gutter,
  blame and staging, two vim modes.
- **Terminals** beside your notes. AI coding agents see what you are looking at through Atlas's MCP server, which is
  open to any agent; plugins offer their own tools to agents too.
- **Other machines' files in your tree**: SSH hosts and copyparty servers appear in the explorer beside the vault's
  folders. A file you opened before still opens from its kept copy when the server is out of reach.
- **Web pages as tabs**, with ad blocking (Linux).

**Everywhere**
- **Capture from anywhere**: the command bar, a global quick-capture window that opens at once, the share sheet and a
  screenshot shortcut on Android. Captures made offline are kept and sent later. Plugins act on captures: a link is
  catalogued, a screenshot's text is read, money becomes a transaction to review.
- **Server mode**: serve your vaults to a browser or the phone, with a password or a sign-in proxy (Authelia,
  Authentik…) in front.
- **Mirrors**: a vault on the laptop or the phone can mirror a vault on your server. The server hands out one writer
  at a time per file, so synchronisation (for example with Syncthing) does not produce conflicts; copies made offline
  that diverge are merged by the core.

## Coming from another app

| You use | In Atlas |
|---|---|
| **Obsidian** | Open your vault as it is. Wikilinks, embeds, callouts, frontmatter, `$math$`, Bases (`.base`), the Tasks plugin's fields and Excalidraw drawings are read and written the same way, and a render audit checks every note against Obsidian's output. Your vault stays usable in Obsidian. |
| **Zotero** | References are notes (`refs/papers/<key>/<key>.md`) with the PDF beside them; the Zotero browser extension saves into Atlas; `refs.bib` is kept current for LaTeX. Highlights and ink are kept in the paper's note, never written into the PDF. |
| **Thunderbird, Gmail** | The Email plugin: IMAP / SMTP and Gmail or Outlook sign-in, three panes, Gmail's keys, remote images blocked by default. Mail stays on the server; you save a mail as a note when it matters. |
| **Google Calendar, Apple Calendar** | The Calendar plugin: your Google, CalDAV or Exchange accounts, or local `.ics` calendars; month, week, day and agenda; Google Calendar's keys. |
| **VS Code, a terminal** | Language servers, git in the gutter, Run / Test buttons, vim modes, and real terminals in tabs beside your notes. |

## Questions

**Where is my data?** In your folder, as files: Markdown notes, the PDFs and pictures you put there, `.ics`
calendars, the companion notes of mail and papers you chose to save. Settings and plugin state live in `.atlas/`
inside it. Caches can be deleted at any time; nothing is lost.

**Do I need a server or an account?** No. The desktop and the phone run the whole app on their own. A server (yours)
only adds access from a browser and a vault shared between devices; Syncthing or any file sync works too.

**Can I keep using Obsidian?** Yes, on the same folder. Atlas writes the formats Obsidian reads.

**Does it phone home?** There is no telemetry. Atlas talks to the services you set up (your mail server, your
calendar) and to the hosts a plugin declares in its manifest, which Atlas enforces.

**How do AI agents fit in?** Atlas runs an MCP server: Claude Code, Codex or any MCP client sees your vault, what you
are looking at, and the tools plugins offer, and works in terminals beside your notes. The tools that write ask for
what the user asked (a capture, a task ticked); generated notes are only rewritten through their own feature.

**Is it stable?** It is young and used daily by its author. The core and `plugins/stable/` keep their formats; see
[the README](../README.md#status).

## Plugins

Plugins live in `plugins/stable/` (used every day and holding up; their settings and files change only with a migration) and
`plugins/beta/` (they work, and may still change). [docs/guides/PLUGIN-MATURITY.md](guides/PLUGIN-MATURITY.md)
says what each tier promises and where each plugin stands. Each plugin's folder has a README.

| Area | Plugins |
|---|---|
| Mail, calendar, people | [Email](../plugins/stable/email), [Calendar (dav)](../plugins/stable/dav), [Notifications](../plugins/beta/notifications), [Plan](../plugins/beta/plan) (nudges for tasks when they fit your day) |
| Catalogue and references | [Catalog](../plugins/beta/catalog) and its sources: [Science / References](../plugins/beta/catalog-papers), [TMDB](../plugins/beta/catalog-tmdb), [Books](../plugins/beta/catalog-books), [Music](../plugins/beta/catalog-music), [Manga and anime](../plugins/beta/catalog-anime), [YouTube](../plugins/beta/catalog-youtube), [Wikipedia](../plugins/beta/catalog-wikipedia) (no keys), [Linkwarden](../plugins/beta/catalog-linkwarden); services told about catalogued things: [Downloader](../plugins/beta/downloader) (MeTube, TubeArchivist or your own) |
| Reading | [Books](../plugins/beta/books), [Manga](../plugins/beta/manga), [Kiwix](../plugins/beta/kiwix), [Paperless](../plugins/beta/paperless) (your documents: a library, a note when one matters, tools for agents), [Immich](../plugins/beta/immich) (your photos by month and people, a search by what is in them), [FreshRSS](../plugins/beta/freshrss) (a feed reader with read and starred marks), [Jellyfin](../plugins/beta/jellyfin), [OCR](../plugins/beta/ocr), [Rnote](../plugins/beta/rnote) |
| Writing and output | [Export](../plugins/beta/export) (LaTeX / PDF), [Mermaid](../plugins/beta/mermaid) (```mermaid diagrams, as Obsidian draws them), [Print](../plugins/beta/print), [Weather](../plugins/beta/weather), [Today](../plugins/beta/today) (the greeting, the day's log, the vault's map) |
| Machines and files | [SSH](../plugins/stable/ssh), [copyparty](../plugins/beta/copyparty), [Run tools](../plugins/beta/run-tools), [Syncthing](../plugins/beta/syncthing), [Zstandard](../plugins/beta/zstd) (`*.zst` opened as the file they hold) |
| Money | [Finance](../plugins/beta/finance) |
| Agents | [Claude](../plugins/beta/claude) |
| To copy from (`plugins/examples/`, not released) | [Word count](../plugins/examples/wordcount) (the smallest plugin), [Word stats](../plugins/examples/helper-js) (a plugin with a helper the core runs), [TTRPG](../plugins/examples/ttrpg) (most of the page side) |

## How it is built

```
            ┌──────────────── the same Svelte 5 page ────────────────┐
            │  desktop window   ·   browser   ·   Android WebView     │
            └───────────────────────────┬────────────────────────────┘
                                        │ HTTP + one event stream (local key, or a sign-in on a server)
┌───────────────────────────────────────┴──────────────────────────────────────┐
│ atlas-core (Rust): the vault's files, the index and search, links and Bases, │
│ tasks, templates, git, PDFs, the mirror, the server, the MCP server, and the │
│ plugin host (settings, secrets, network permissions, scheduled tools)        │
└──────────┬──────────────────────────────────────────────┬────────────────────┘
           │ JSON over a pipe, or in-process (QuickJS)     │ in-process
   plugin helpers (JavaScript, Python or Rust)      the desktop app (Tauri), the CLI,
   + each plugin's page side in JavaScript          the Android app (JNI), the capture box
```

- **One core everywhere.** The desktop app, the server and the Android app run the same Rust core, and the page talks
  to it over HTTP in each case. A feature is built once and reaches every device.
- **Plugins** have a page side in JavaScript (`main.js`, optionally a `view.js` pane, either one possibly built from
  Svelte) that reloads when saved. They can also have a *helper*: JavaScript run inside the core by QuickJS (the same
  on the phone), or a long-running program — Python with only the standard library, or a compiled Rust program — that
  speaks JSON over a pipe and can call the core back on that same pipe. A plugin declares its settings, secrets,
  network hosts, agent tools, schedules and what it requires or provides in `plugin.toml`; Atlas draws the settings
  page from those declarations and enforces the rest ([docs/guides/PLUGIN-API.md](guides/PLUGIN-API.md)).
- **Extending without touching this repository**: commands, templates, pages, CSS snippets and plugins can all live
  in a vault's `.atlas/` folder ([docs/guides/EXTENDING.md](guides/EXTENDING.md)).

### Repository map

| Path | What it is |
|---|---|
| `crates/atlas-core` | The core: files, index, API, server, mirror, plugin host, MCP |
| `crates/atlas` | The `atlas` CLI: serve, capture, run commands, open files |
| `crates/atlas-app` | The desktop window (Tauri), with the core in-process |
| `crates/atlas-android` | The Android apps: the in-app core over JNI, the native screens (Java, no Gradle), the pen notepad |
| `crates/atlas-capture` | The quick-capture box, a native window drawn on the CPU so it opens at once |
| `crates/atlas-pen` | Pen strokes to shapes, shared by the phone's notepad and the web drawing |
| `crates/atlas-template` | The template language (`{{…}}`), a superset of Obsidian's |
| `crates/atlas-text`, `crates/atlas-plugin` | Helpers shared with plugin engines, and the Rust plugin SDK |
| `ui/` | The interface: Svelte 5 + TypeScript, CodeMirror 6, dockview |
| `plugins/stable`, `plugins/beta` | The plugins, by maturity ([docs/guides/PLUGIN-MATURITY.md](guides/PLUGIN-MATURITY.md)) |
| `plugins/examples` | The smallest working plugins to copy from |
| `packaging/` | Linux packages, the Docker image, the icon masters |
| `scripts/dev/` | The gate, probes, screenshots, the dev server |

