<p align="center">
  <img src="packaging/icon/atlas.svg" width="96" alt="">
</p>

<h1 align="center">Atlas</h1>

<p align="center">
  <b>Your notes, papers, mail, calendar and terminals in one window,<br>over one folder of plain files that stays yours.</b>
</p>

<p align="center">
  <a href="https://github.com/Alneb/atlas/actions/workflows/ci.yml"><img src="https://github.com/Alneb/atlas/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0-blue" alt="License: AGPL-3.0"></a>
  <img src="https://img.shields.io/badge/status-early-orange" alt="Status: early">
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/img/readme/workspace-dark.webp">
  <img src="docs/img/readme/workspace-light.webp" alt="Atlas: two notes side by side, one with its properties, a callout and an embedded Bases table, the other with LaTeX and a table">
</picture>

<sub>A demo vault (<code>scripts/dev/readme-shots.mjs</code> builds it and takes these shots).</sub>

## Install

**Linux, Flatpak** (any distribution; `flatpak update` keeps it current):

```sh
flatpak install --user -y https://alneb.github.io/atlas/flatpak/atlas.flatpakref
```

**Debian, Ubuntu:**

```sh
wget https://github.com/Alneb/atlas/releases/latest/download/atlas_amd64.deb && sudo apt install ./atlas_amd64.deb
```

**Fedora:**

```sh
sudo dnf install https://github.com/Alneb/atlas/releases/latest/download/atlas.x86_64.rpm
```

**macOS, Windows, Android, AppImage:** from the [latest release](https://github.com/Alneb/atlas/releases/latest).
Every other way, and running your own server: [docs/guides/INSTALL.md](docs/guides/INSTALL.md).

## Why Atlas

Your working life is spread over apps that don't talk to each other, and each one keeps your data in its own
database. Atlas brings them into one place, and that place is a folder:

- **Plain files.** Notes are Markdown. Papers, saved mail, `.ics` calendars, drawings and tables sit beside them. The
  same folder opens in Obsidian, and `grep` still works.
- **Everything links.** A `[[wikilink]]` reaches a note, a paper, a mail, an event or a task, and the link comes back
  as a backlink.
- **One window.** Notes as good as Obsidian, references as in Zotero, mail as in Thunderbird, calendars, a code editor
  with language servers, and real terminals.
- **Plugins for the rest.** Around forty of them, from Jellyfin to your bank, installed from the first screen.
- **Ready for agents.** Its MCP server shows Claude Code, Codex or any other agent your vault and what you're looking at.
- **Everywhere.** Linux, macOS, Windows, Android (e-ink tablets too) and your own server.

[The full tour](docs/FEATURES.md) also covers moving over from Obsidian, Zotero or Thunderbird.

## Build from source

```sh
npm --prefix ui ci && npm --prefix ui run build    # the interface
cargo build                                        # the core, the CLI and the desktop app
bash scripts/dev/dev.sh ~/Notes                    # hot reload at http://localhost:5173
```

Start with [DEVELOPING.md](docs/guides/DEVELOPING.md) for the code and [PLUGIN-API.md](docs/guides/PLUGIN-API.md) for
plugins; [docs/INDEX.md](docs/INDEX.md) lists every document.

## Status

Atlas is young and used every day by its author, on a desktop, a phone, an e-ink tablet and a home server. Expect
rough edges, settings that still move, and plugins at different levels of polish: `plugins/stable/` keeps its
promises, `plugins/beta/` may still change. Changes are listed in [docs/CHANGELOG.md](docs/CHANGELOG.md).

## Contributing

Issues and pull requests are welcome. Start with [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md). AI coding agents
follow [AGENTS.md](AGENTS.md). Please report security issues privately ([docs/SECURITY.md](docs/SECURITY.md)), and
follow the [code of conduct](docs/CODE_OF_CONDUCT.md).

## License

[AGPL-3.0-or-later](LICENSE), except the plugin SDK (`crates/atlas-plugin`, `crates/atlas-core/sdk/js`), which is
MIT OR Apache-2.0 so plugins may carry any licence. Third-party code inside the repository keeps its own licence
([docs/THIRD-PARTY.md](docs/THIRD-PARTY.md)).
