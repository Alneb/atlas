//! The files a synced vault never hands to another device: passwords, tokens and private keys kept beside the notes they
//! belong to. One rule for both ends of the mirror (mirror_guard.rs, the `/api/lease` handlers): a device does not send
//! such a file nor ask for one, and a server neither takes nor gives one, whatever version of Atlas asks. Files made to
//! travel are not in it: a public key, an encrypted store's `.gpg`, a KeePass file, a `.env.example`.

/// Folders whose content is a program's keys, wherever they stand in the vault.
const FOLDERS: &[&str] = &[".ssh", ".gnupg", ".aws", ".kube"];
/// Files that hold a password or a token in the clear, by their usual names.
const NAMES: &[&str] = &[".env", ".envrc", ".netrc", "_netrc", ".pgpass", ".git-credentials", ".npmrc", ".pypirc", "credentials.json", "client_secret.json"];
/// Private keys and the stores that hold them.
const ENDINGS: &[&str] = &[".pem", ".p12", ".pfx", ".jks", ".keystore", ".ppk"];
/// OpenSSH's private keys, alone or with a suffix (`id_ed25519_work`); the `.pub` beside each is public.
const SSH_KEYS: &[&str] = &["id_rsa", "id_dsa", "id_ecdsa", "id_ed25519"];
/// A `.env.…` that is a pattern to copy, with no values in it.
const PATTERNS: &[&str] = &[".example", ".sample", ".template", ".dist"];

/// Whether `rel` (vault-relative, `/`-separated) stays on this device by its name.
pub fn by_name(rel: &str) -> bool {
    let rel = rel.to_lowercase();
    let mut parts: Vec<&str> = rel.split(['/', '\\']).filter(|p| !p.is_empty()).collect();
    let Some(name) = parts.pop() else { return false };
    parts.iter().any(|p| FOLDERS.contains(p))
        || NAMES.contains(&name)
        || (name.starts_with(".env.") && !PATTERNS.iter().any(|p| name.ends_with(p)))
        || ENDINGS.iter().any(|e| name.ends_with(e))
        || (SSH_KEYS.iter().any(|k| name.starts_with(k)) && !name.ends_with(".pub") && !name.ends_with(".md"))
}

/// Whether a file is a private key whatever it is called: one that opens with a PEM private-key line. A note that quotes
/// one further down is a note.
pub fn by_content(bytes: &[u8]) -> bool {
    let head = String::from_utf8_lossy(&bytes[..bytes.len().min(256)]);
    let first = head.trim_start_matches('\u{feff}').trim_start().lines().next().unwrap_or("").trim_end();
    first.starts_with("-----BEGIN ") && (first.ends_with("PRIVATE KEY-----") || first.ends_with("PRIVATE KEY BLOCK-----"))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn passwords_and_keys_stay_by_name() {
        for p in [".env", "code/app/.env.local", "Code/.ENV", ".ssh/config", "backup/.gnupg/pubring.kbx", "keys/server.pem", "keys/id_ed25519", "keys/id_rsa_work", "app/release.keystore", "credentials.json"] {
            assert!(by_name(p), "{p}");
        }
        for p in ["notes/env.md", "code/.env.example", "keys/id_ed25519.pub", "pass/mail.gpg", "keys.kdbx", "talk.key", "notes/id_rsa explained.md", "notes/ssh/config.md", ".atlas/config.toml", ""] {
            assert!(!by_name(p), "{p}");
        }
    }

    #[test]
    fn a_private_key_stays_whatever_its_name() {
        assert!(by_content(b"-----BEGIN OPENSSH PRIVATE KEY-----\nAAAA\n")); // scan:allow (a made-up key)
        assert!(by_content(b"\n-----BEGIN RSA PRIVATE KEY-----\r\nAAAA\n")); // scan:allow (a made-up key)
        assert!(!by_content(b"-----BEGIN CERTIFICATE-----\nAAAA\n"));
        assert!(!by_content(b"# Keys\n\n-----BEGIN OPENSSH PRIVATE KEY-----\n"), "a note about keys"); // scan:allow (a made-up key)
        assert!(!by_content(b""));
    }
}
