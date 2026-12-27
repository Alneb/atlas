//! What a server's listing costs to send. A large vault's is megabytes, and between two rounds next to nothing of it
//! changes, so a device names the listing it has ([`digest`]) and is told what became different since ([`since`],
//! [`Changes::onto`]). Pure: the server's memory of its last listings and the messages are sync_net.rs's.
use crate::sync_plan::Copy;
use crate::sync_round::Listing;
use crate::vault_write::ContentHash;

/// What a newer listing has that an older one had not. The unreadable places and the programs are few: they come whole.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Changes {
    pub files: Copy<ContentHash>,
    pub gone: Vec<String>,
    pub left: Vec<String>,
    pub runs: Vec<String>,
}

/// A listing's name: the same for the same vault holding the same files.
pub fn digest(l: &Listing<ContentHash>) -> String {
    let mut text = format!("{}\n", l.vault);
    for (path, version) in &l.files {
        text.push_str(&format!("{}\t{path}\n", version.to_hex()));
    }
    for path in &l.left {
        text.push_str(&format!("-\t{path}\n"));
    }
    for path in &l.runs {
        text.push_str(&format!("x\t{path}\n"));
    }
    ContentHash::of(text.as_bytes()).to_hex()
}

/// From `old` to `new`; `None` when they are two vaults.
pub fn since(old: &Listing<ContentHash>, new: &Listing<ContentHash>) -> Option<Changes> {
    (old.vault == new.vault).then(|| Changes {
        files: new.files.iter().filter(|(p, v)| old.files.get(*p) != Some(v)).map(|(p, v)| (p.clone(), *v)).collect(),
        gone: old.files.keys().filter(|p| !new.files.contains_key(*p)).cloned().collect(),
        left: new.left.clone(),
        runs: new.runs.clone(),
    })
}

impl Changes {
    pub fn onto(self, mut old: Listing<ContentHash>) -> Listing<ContentHash> {
        old.files.extend(self.files);
        for path in &self.gone {
            old.files.remove(path);
        }
        old.left = self.left;
        old.runs = self.runs;
        old
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn listing(vault: &str, files: &[(&str, &str)], left: &[&str]) -> Listing<ContentHash> {
        let files = files.iter().map(|(p, text)| (p.to_string(), ContentHash::of(text.as_bytes()))).collect();
        Listing { vault: vault.into(), files, left: left.iter().map(|p| p.to_string()).collect(), runs: vec![] }
    }

    #[test]
    fn a_listing_is_the_one_before_and_what_changed_since() {
        let old = listing("v", &[("a.md", "1"), ("b.md", "2"), ("c.md", "3")], &["x"]);
        let new = listing("v", &[("a.md", "1"), ("b.md", "2 more"), ("d.md", "4")], &[]);
        let c = since(&old, &new).unwrap();
        assert_eq!((c.files.keys().cloned().collect::<Vec<_>>(), &c.gone), (vec!["b.md".to_string(), "d.md".into()], &vec!["c.md".to_string()]));
        assert_eq!(c.onto(old.clone()), new);
        assert_eq!(digest(&since(&old, &old).unwrap().onto(old.clone())), digest(&old));
        assert!(since(&old, &listing("another", &[], &[])).is_none());
        let names = [&old, &new, &listing("v", &[("a.md", "1"), ("b.md", "2"), ("c.md", "3")], &[]), &listing("w", &[("a.md", "1"), ("b.md", "2"), ("c.md", "3")], &["x"])].map(digest);
        assert_eq!(names.iter().collect::<std::collections::BTreeSet<_>>().len(), 4, "anything different is another listing");
    }
}
