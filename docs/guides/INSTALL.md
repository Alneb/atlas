# Installing Atlas

Every way to install Atlas, on every system. The short version is in the [README](../../README.md).

## One line each (Linux)

```sh
# Flatpak, any distribution (then `flatpak update`)
flatpak install --user -y https://alneb.github.io/atlas/flatpak/atlas.flatpakref
# Debian, Ubuntu
wget https://github.com/Alneb/atlas/releases/latest/download/atlas_amd64.deb && sudo apt install ./atlas_amd64.deb
# Fedora (openSUSE: the same address with `sudo zypper install`)
sudo dnf install https://github.com/Alneb/atlas/releases/latest/download/atlas.x86_64.rpm
# AppImage, no install (it adds itself to the menu on its first start)
wget -O ~/Atlas.AppImage https://github.com/Alneb/atlas/releases/latest/download/atlas-x86_64.AppImage && chmod +x ~/Atlas.AppImage && ~/Atlas.AppImage
```

The Flatpak comes from Atlas's own signed repository ([FLATPAK-REPO.md](FLATPAK-REPO.md)); the others from the latest
published release, where each package is also kept under a fixed name for these lines.

## Every system

| System | How |
|---|---|
| **Linux, any distribution (Flatpak, recommended)** | `flatpak install --user https://alneb.github.io/atlas/flatpak/atlas.flatpakref` — then `flatpak update` keeps it current. [More](FLATPAK-REPO.md) |
| **Debian, Ubuntu** | the `.deb` from the [latest release](https://github.com/Alneb/atlas/releases/latest): `sudo apt install ./Atlas_*.deb` |
| **Fedora, openSUSE** | the `.rpm` from the [latest release](https://github.com/Alneb/atlas/releases/latest): `sudo dnf install ./Atlas-*.rpm` |
| **Any Linux, no install** | the `.AppImage`: `chmod +x Atlas_*.AppImage` and run it; on its first start it adds itself to your menu |
| **macOS** (11+) | the `.dmg`. Not notarized yet: the first time, right-click Atlas → **Open** |
| **Windows** (10+) | the `-setup.exe` (installs for your user, no admin rights). Not signed yet: SmartScreen → **More info → Run anyway** |
| **Android** | `atlas.apk` (or **Atlas for Boox** on an e-ink tablet); with [Obtainium](https://obtainium.imranr.dev/), the filter `^atlas\.apk$` |
| **Your server** | Docker: see [Server](#server-docker) below |

Every package carries the `atlas` command line and the quick-capture box. Nothing to sign up for: Atlas runs on your
machine, and a server is optional.

> **No Atlas in the menu after the Flatpak?** On a computer that just got Flatpak (Ubuntu ships without it), the desktop
> finds Flatpak apps only after the next sign-in: log out and back in.

## Details

**Linux packages.** The Flatpak comes from the repository above (or as the release's `atlas.flatpak` bundle:
`flatpak install --user atlas.flatpak`); the AppImage, `.deb` and `.rpm` from the
[latest release](https://github.com/Alneb/atlas/releases); or build from source (below). The `.deb` and `.rpm` install
the `atlas` command line beside the app (`/usr/bin/atlas`), and the quick-capture box (`atlas-capture`, with the menu
entry **Atlas Capture**: give it a key in your desktop's shortcut settings, CAPTURE.md); both are also
files of their own in each release. The AppImage puts `atlas` and `atlas-capture` in `~/.local/bin` when it starts. In every desktop package `atlas` runs the app's own program in
command-line mode, so it needs the desktop's libraries; on a server without them use the release's standalone `atlas`
file or Docker.

**Android with Obtainium.** A release carries three APKs (the full app, the Boox build, the capture app): give the app's
entry the APK filter `^atlas\.apk$` so Obtainium installs the right one.

**Android.** The APKs are attached to each release. They are signed with the project's key, so later versions install
as updates ([ANDROID.md](ANDROID.md)).

### Server (Docker)

Every folder in `./vaults` becomes a vault at `http://<host>:7700/v/<folder>/`:

```sh
cp .env.example .env                                   # where your vaults are, which user owns them
docker compose run --rm atlas server password          # once: set the owner's password
docker compose up -d
```

To put a sign-in proxy in front, see [SERVER.md](SERVER.md).

## What runs where

| | |
|---|---|
| **Linux** | The desktop app (AppImage, `.deb`, `.rpm`, Flatpak), the `atlas` CLI and the capture box `atlas-capture`. |
| **macOS, Windows** | Built by the same workflow (`.dmg`, NSIS installer), with the `atlas` CLI and the capture box inside; not yet signed or notarized, and less tried. On Windows the installer puts **Atlas Capture** in the Start menu, on Ctrl+Alt+Shift+C; on macOS Atlas takes Ctrl+Cmd+C for it while it runs. On Windows, plugins that need a shell use Git for Windows' `sh`. Ad blocking and web tabs are Linux-only for now. |
| **Android** | Three APKs: **Atlas** (the full app, with the core inside it), **Atlas for Boox** (the same app tuned for e-ink and the Boox pen) and **Atlas capture** (just the capture box). |
| **A server** | `atlas serve` or the Docker image. Every folder in `./vaults` becomes a vault. |

Each plugin states where it works in its manifest's `[platforms]`, and Settings says why a plugin is unavailable on the
system you are on.

## Build from source

You need Rust (stable), Node 20+ and, on Linux, the WebKitGTK development packages Tauri asks for
(`libwebkit2gtk-4.1-dev`, `libgtk-3-dev`, `libdbus-1-dev`, `libxkbcommon-dev` on Debian and Ubuntu).

```sh
npm --prefix ui ci && npm --prefix ui run build   # the interface, embedded into the binaries
cargo build                                       # the core and CLI (target/debug/atlas) and the desktop app
bash scripts/dev/dev.sh ~/Notes                   # the core and the UI with hot reload → http://localhost:5173
bash packaging/install.sh                         # build and install the desktop app and the CLI for this user
bash scripts/dev/gate.sh                          # every check: secrets scan, Rust tests, lints, types, build, end-to-end
```

The end-to-end tests need Playwright's Chromium once: `npx --prefix ui playwright install chromium`. Plugins with a
compiled helper build it with their own `engine/build.sh`; plugins with a Svelte pane or a TypeScript helper are built
with `node scripts/dev/plugin-ui.mjs plugins/<tier>/<id>`. The Android toolchain is downloaded into `local/` by
`crates/atlas-android/get-toolchain.sh`, and `build-apk.sh` builds the APKs with neither Gradle nor Android Studio.
