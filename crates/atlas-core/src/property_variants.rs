//! Values of one property that differ only in case or a plural ending (`Report` / `report`, `collection` /
//! `collections`): a base filtering on one spelling silently misses the notes written with the other. Found here,
//! with the spelling most notes use offered as the one to keep; [`rename`] then writes that spelling into each note
//! through its own frontmatter edit (the user's notes change only when asked: a dry run first says which ones).
use crate::config::Config;
use crate::{Result, Workspace};
use serde_yaml::Value;
use std::collections::HashMap;
use std::path::Path;

/// One property's spellings of one value.
#[derive(Debug, Clone, serde::Serialize)]
pub struct Variants {
    pub key: String,
    /// Each spelling and how many notes use it, the most used first.
    pub values: Vec<Spelling>,
    /// The spelling to keep: the most used one.
    pub to: String,
}

#[derive(Debug, Clone, serde::Serialize)]
pub struct Spelling {
    pub value: String,
    pub notes: u32,
}

/// What a value is "the same as": lower case, and a plural taken back to its singular (`entries` → `entry`,
/// `collections` → `collection`). Words of three letters or fewer and `-ss` endings (`class`) stay as they are.
fn same_as(v: &str) -> String {
    let l = v.trim().to_lowercase();
    if let Some(stem) = l.strip_suffix("ies").filter(|s| s.chars().count() >= 2) {
        return format!("{stem}y");
    }
    if l.chars().count() > 3 && l.ends_with('s') && !l.ends_with("ss") {
        return l[..l.len() - 1].to_string();
    }
    l
}

/// A value's text items: a string, or a list's strings (numbers and booleans have one spelling).
fn texts(v: &Value) -> Vec<&str> {
    match v {
        Value::String(s) => vec![s.trim()],
        Value::Sequence(xs) => xs.iter().filter_map(Value::as_str).map(str::trim).collect(),
        _ => vec![],
    }
    .into_iter()
    .filter(|s| !s.is_empty())
    .collect()
}

/// Every property whose values come in several spellings, the most notes first.
pub fn find(root: &Path, cfg: &Config) -> Vec<Variants> {
    let index = crate::links::scan(root, cfg);
    // key → its form → spelling → notes
    let mut by: HashMap<&str, HashMap<String, HashMap<&str, u32>>> = HashMap::new();
    for parsed in index.parsed.values() {
        for (key, v) in parsed.props.iter() {
            for t in texts(v) {
                *by.entry(key).or_default().entry(same_as(t)).or_default().entry(t).or_default() += 1;
            }
        }
    }
    let mut out: Vec<Variants> = by
        .into_iter()
        .flat_map(|(key, forms)| {
            forms.into_values().filter(|s| s.len() > 1).map(move |spellings| {
                let mut values: Vec<Spelling> = spellings.into_iter().map(|(value, notes)| Spelling { value: value.to_string(), notes }).collect();
                values.sort_by(|a, b| b.notes.cmp(&a.notes).then_with(|| a.value.cmp(&b.value)));
                Variants { key: key.to_string(), to: values[0].value.clone(), values }
            })
        })
        .collect();
    out.sort_by(|a, b| {
        let n = |v: &Variants| v.values.iter().map(|s| s.notes).sum::<u32>();
        n(b).cmp(&n(a)).then_with(|| a.key.cmp(&b.key)).then_with(|| a.to.cmp(&b.to))
    });
    out
}

/// The notes whose `key` holds one of `from` (as its value or a list item), with that spelling made `to`; written
/// only when `apply`. Says which notes (vault-relative paths, sorted) changed or would change.
pub fn rename(ws: &Workspace, key: &str, from: &[String], to: &str, apply: bool) -> Result<Vec<String>> {
    let to = to.trim();
    if to.is_empty() {
        return Err(crate::Error::BadRequest("say which spelling to keep".into()));
    }
    let gone = |s: &str| s != to && from.iter().any(|f| f.trim() == s);
    let index = crate::links::scan(ws.root(), &ws.config()?);
    let mut paths: Vec<String> = index
        .parsed
        .iter()
        .filter(|(_, p)| p.props.iter().any(|(k, v)| k == key && texts(v).into_iter().any(|s| gone(s))))
        .map(|(path, _)| path.clone())
        .collect();
    paths.sort();
    if !apply {
        return Ok(paths);
    }
    for rel in &paths {
        let path = ws.resolve(rel)?;
        crate::vault_write::modify(&path, |text| {
            // the value as the note holds it now (the index may be a moment old), each old spelling made `to`
            let props = crate::links::frontmatter(text);
            let Some(v) = props.get(key) else { return Ok(text.to_string()) };
            let new = match v {
                Value::String(s) if gone(s.trim()) => Value::String(to.to_string()),
                Value::Sequence(xs) => {
                    let mut items: Vec<Value> = Vec::new();
                    for x in xs {
                        let x = match x.as_str() {
                            Some(s) if gone(s.trim()) => Value::String(to.to_string()),
                            _ => x.clone(),
                        };
                        if !items.contains(&x) {
                            items.push(x); // `[Report, report]` becomes one item
                        }
                    }
                    Value::Sequence(items)
                }
                _ => return Ok(text.to_string()),
            };
            Ok(crate::frontmatter::set_property(text, key, &new))
        })?;
    }
    Ok(paths)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn a_plural_or_another_case_is_the_same_value_a_short_word_or_ss_is_not() {
        assert_eq!(same_as("Report"), "report");
        assert_eq!(same_as("collections"), "collection");
        assert_eq!(same_as("Entries"), "entry");
        assert_eq!(same_as("class"), "class");
        assert_eq!(same_as("bus"), "bus");
        assert_ne!(same_as("talk"), same_as("task"));
    }

    #[test]
    fn spellings_are_found_and_renamed_to_the_commonest_only_when_applied() {
        let d = tempfile::tempdir().unwrap();
        let w = |p: &str, t: &str| std::fs::write(d.path().join(p), t).unwrap();
        w("a.md", "---\ntype: report\n---\nA\n");
        w("b.md", "---\ntype: report\n---\nB\n");
        w("c.md", "---\ntype: Report\ntags: [x]\n---\nC\n");
        w("d.md", "---\ntype: [Collections, collection, paper]\n---\nD\n");
        w("e.md", "---\ntype: collection\nyear: 1996\n---\nE\n");
        w("f.md", "---\ntype: Talk\n---\nF\n");
        let ws = Workspace::open(d.path()).unwrap();
        let found = find(d.path(), &ws.config().unwrap());
        assert_eq!(found.len(), 2, "{found:?}");
        let report = found.iter().find(|v| v.to == "report").unwrap();
        assert_eq!((report.key.as_str(), report.values.len(), report.values[0].notes), ("type", 2, 2));
        let coll = found.iter().find(|v| v.to == "collection").unwrap();
        assert_eq!(coll.values.iter().map(|s| s.value.as_str()).collect::<Vec<_>>(), ["collection", "Collections"]);

        let from = vec!["Report".to_string()];
        assert_eq!(rename(&ws, "type", &from, "report", false).unwrap(), ["c.md"]);
        assert!(std::fs::read_to_string(d.path().join("c.md")).unwrap().contains("type: Report"), "a dry run writes nothing");
        rename(&ws, "type", &from, "report", true).unwrap();
        let c = std::fs::read_to_string(d.path().join("c.md")).unwrap();
        assert!(c.contains("type: report") && c.contains("tags: [x]") && c.ends_with("C\n"), "{c}");
        rename(&ws, "type", &["Collections".to_string()], "collection", true).unwrap();
        let dd = std::fs::read_to_string(d.path().join("d.md")).unwrap();
        assert!(dd.contains("collection") && !dd.contains("Collections") && dd.contains("paper"), "{dd}");
        assert!(find(d.path(), &ws.config().unwrap()).is_empty());
    }
}
