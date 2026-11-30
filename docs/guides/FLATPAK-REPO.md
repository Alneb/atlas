# The Flatpak repository (GitHub Pages)

People install Atlas with one command, and `flatpak update` brings every published release:

```sh
flatpak install --user -y https://alneb.github.io/atlas/flatpak/atlas.flatpakref
```

The page at `https://alneb.github.io/atlas/flatpak/` says the
same, with a button for software centres.

## How it is made

`.github/workflows/flatpak-repo.yml` runs when a release is **published** (a draft never reaches anyone), or by hand
for a tag:

1. It downloads that release's `atlas.flatpak` — the bundle `packages.yml` built and the release carries — so the
   repository holds exactly what the release does; nothing is compiled again.
2. It imports the bundle into a fresh OSTree repository (`flatpak build-import-bundle`), signs it with the
   repository's key, and runs `flatpak build-update-repo` (summary, static deltas, prune).
3. `packaging/flatpak/repo-files.sh` writes beside it `atlas.flatpakref` (installs the app and adds the repository;
   `RuntimeRepo` points at Flathub, so the GNOME runtime comes from there), `atlas.flatpakrepo` (the repository
   alone, for `flatpak remote-add`), `index.html` and the icon. Both install files carry the public key.
4. The site is deployed to GitHub Pages with `actions/deploy-pages`.

A fresh repository each release (no history kept): an installed copy updates because the new commit is newer than
its own; old commits are of no use to anyone pulling.

## Setting it up, once

1. Make the signing key and store it as the secret `FLATPAK_GPG_PRIVATE_KEY`:
   `bash packaging/flatpak/repo-key.sh --set` (or without `--set`, then `gh secret set FLATPAK_GPG_PRIVATE_KEY <
   target/flatpak-key/private.asc`). Keep `target/flatpak-key/private.asc` somewhere safe: a new key means every
   user must add the repository again.
2. GitHub → Settings → Pages → Build and deployment → Source: **GitHub Actions**.
3. Publish a release (or run the workflow by hand for the latest one).

Without the secret the workflow stops with an error saying so: an unsigned repository is never published.

## When a launcher does not show up

Flatpak installs its launchers and icons under `~/.local/share/flatpak/exports/share` (or
`/var/lib/flatpak/exports/share`). The desktop reads them through `XDG_DATA_DIRS`, which `/etc/profile.d/flatpak.sh`
sets at sign-in: on a machine where Flatpak was just installed (Ubuntu ships without it), the first app shows in the
menu only after logging out and back in. The page says so. The app itself ships an SVG icon and PNGs at 128, 256 and
512 px, and its window's app id is the Flatpak's id (`FLATPAK_ID`), so the running window matches its launcher.
