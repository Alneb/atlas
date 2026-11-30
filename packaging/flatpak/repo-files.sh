#!/usr/bin/env bash
# The files beside the Flatpak repository on GitHub Pages (.github/workflows/flatpak-repo.yml, docs/guides/FLATPAK-REPO.md):
#   atlas.flatpakref        — `flatpak install --user <base>/atlas.flatpakref`: adds the repository, installs Atlas and
#                              the GNOME runtime (from Flathub, named by RuntimeRepo), in one command or one click
#   atlas.flatpakrepo       — `flatpak remote-add --user atlas <base>/atlas.flatpakrepo`: the repository alone
#   index.html              — the page a person lands on: the commands to copy, and what to do if no icon shows
#   icon.svg                — the repository's icon
# Both install files carry the repository's public key, so every download is checked against its signature.
#
#   bash packaging/flatpak/repo-files.sh <base url> <homepage> <public key file> <out dir>
set -euo pipefail
base=${1%/}; home=$2; key=$3; out=$4
here=$(cd "$(dirname "$0")" && pwd)
[ -s "$key" ] || { echo "[repo-files] the public key $key is empty" >&2; exit 1; }
mkdir -p "$out"
gpgkey=$(base64 -w0 < "$key")
app=io.github.alneb.Atlas

echo "[repo-files] $out/atlas.flatpakref (installs $app from $base/repo/)"
cat > "$out/atlas.flatpakref" <<EOF
[Flatpak Ref]
Name=$app
Branch=master
Title=Atlas
Url=$base/repo/
SuggestRemoteName=atlas
Homepage=$home
Icon=$base/icon.svg
RuntimeRepo=https://dl.flathub.org/repo/flathub.flatpakrepo
IsRuntime=false
GPGKey=$gpgkey
EOF
# the same file under the app's id, the name software centres show when they offer it
cp "$out/atlas.flatpakref" "$out/$app.flatpakref"

echo "[repo-files] $out/atlas.flatpakrepo"
cat > "$out/atlas.flatpakrepo" <<EOF
[Flatpak Repo]
Title=Atlas
Url=$base/repo/
Homepage=$home
Comment=Notes, papers, mail, code and terminals over plain files
Description=The Atlas desktop app, from its GitHub releases
Icon=$base/icon.svg
GPGKey=$gpgkey
EOF

cp "$here/../icon/atlas.svg" "$out/icon.svg"

echo "[repo-files] $out/index.html"
cat > "$out/index.html" <<EOF
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Install Atlas (Flatpak)</title>
<link rel="icon" href="icon.svg">
<style>
  :root { color-scheme: light dark; --bg: #fbfaf7; --fg: #1d1c1a; --muted: #6b675f; --code: #f0ede6; --accent: #2f6fdb; }
  @media (prefers-color-scheme: dark) { :root { --bg: #17181a; --fg: #e8e6e1; --muted: #a09c94; --code: #24262a; --accent: #7aa7ff; } }
  body { margin: 0; background: var(--bg); color: var(--fg); font: 16px/1.55 system-ui, sans-serif; }
  main { max-width: 44rem; margin: 0 auto; padding: 3rem 1.25rem; }
  header { display: flex; align-items: center; gap: 1rem; }
  header img { width: 64px; height: 64px; }
  h1 { margin: 0; font-size: 1.9rem; }
  h2 { margin-top: 2.2rem; font-size: 1.15rem; }
  p, li { color: var(--fg); }
  .muted { color: var(--muted); }
  pre { background: var(--code); padding: 0.9rem 1rem; border-radius: 8px; overflow-x: auto; font-size: 0.92rem; }
  a { color: var(--accent); }
  .btn { display: inline-block; margin-top: 0.6rem; padding: 0.55rem 1.1rem; border-radius: 8px; background: var(--accent); color: #fff; text-decoration: none; font-weight: 600; }
</style>
<main>
  <header><img src="icon.svg" alt=""><div><h1>Atlas</h1><p class="muted">Notes, papers, mail, code and terminals over plain files.</p></div></header>

  <h2>Install</h2>
  <p>One command, on any Linux with Flatpak (Ubuntu: <code>sudo apt install flatpak</code> first). It adds this
  repository and installs Atlas with the GNOME runtime it runs on (from Flathub), signed:</p>
  <pre>flatpak install --user -y $base/atlas.flatpakref</pre>
  <p>Or open the file with your software centre:</p>
  <a class="btn" href="atlas.flatpakref">atlas.flatpakref</a>

  <h2>Update</h2>
  <pre>flatpak update</pre>
  <p class="muted">Each published release of Atlas reaches this repository; your software centre offers it too.</p>

  <h2>No Atlas icon in the menu?</h2>
  <p>The first time a computer gets a Flatpak app, the desktop learns where Flatpak keeps its launchers only at the
  next sign-in: <strong>log out and back in</strong> (or restart) and Atlas is in the app grid. Until then it starts
  with <code>flatpak run $app</code>.</p>
  <p class="muted">On Ubuntu, also make sure the <code>flatpak</code> package came from apt (not only the Snap
  store's software centre), so its <code>/etc/profile.d/flatpak.sh</code> is there.</p>

  <h2>Uninstall</h2>
  <pre>flatpak uninstall --user $app
flatpak remote-delete --user atlas</pre>

  <p class="muted">Source and other packages (AppImage, deb, rpm, macOS, Windows, Android): <a href="$home">$home</a>.</p>
</main>
</html>
EOF
echo "[repo-files] done"
