#!/usr/bin/env bash
# Makes the key the Flatpak repository is signed with (docs/guides/FLATPAK-REPO.md), in a throwaway GnuPG home: an
# ed25519 signing key with no passphrase (CI signs unattended), never expiring. Prints where the private half is and
# the command that stores it as the repository's secret; stores it only when asked (`--set`, needs `gh` signed in).
#
#   bash packaging/flatpak/repo-key.sh          → target/flatpak-key/{private,public}.asc
#   bash packaging/flatpak/repo-key.sh --set    → the same, then `gh secret set FLATPAK_GPG_PRIVATE_KEY`
set -euo pipefail
root=$(cd "$(dirname "$0")/../.." && pwd)
out="$root/target/flatpak-key"
if [ -s "$out/private.asc" ]; then
  echo "[repo-key] $out/private.asc exists already: kept (delete it to make a new key; users then re-add the repository)"
else
  mkdir -p "$out"
  export GNUPGHOME
  GNUPGHOME=$(mktemp -d)
  trap 'rm -rf "$GNUPGHOME"' EXIT
  echo "[repo-key] making an ed25519 signing key (no passphrase, no expiry)"
  gpg --batch --passphrase '' --quick-gen-key "Atlas Flatpak repository" ed25519 sign never
  gpg --batch --armor --export-secret-keys > "$out/private.asc"
  gpg --batch --armor --export > "$out/public.asc"
  chmod 600 "$out/private.asc"
  echo "[repo-key] written: $out/private.asc (secret: keep it out of git; target/ is ignored), $out/public.asc"
fi
if [ "${1:-}" = "--set" ]; then
  echo "[repo-key] storing it as the repository secret FLATPAK_GPG_PRIVATE_KEY"
  gh secret set FLATPAK_GPG_PRIVATE_KEY < "$out/private.asc"
else
  echo "[repo-key] to store it: gh secret set FLATPAK_GPG_PRIVATE_KEY < $out/private.asc   (or run this with --set)"
fi
