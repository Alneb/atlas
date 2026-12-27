//! What a round of Atlas's own sync does with each file, decided from three versions of it and nothing else: the one
//! both copies last had (`synced`), the one here, the one on the server. So a change made offline, by another program
//! or by a restored backup is found like any other, and no clock is compared. Pure: the round that reads the disks and
//! carries the bytes acts on the answer.
//!
//! Two rules protect the files. A deletion only ever follows a version both copies had, unchanged since: content wins
//! over a deletion, and a file never synced is never deleted. And a round that would delete much of either copy
//! ([`Plan::wary`]) deletes nothing until a person says so: an unmounted disk looks like an emptied folder.
use std::collections::{BTreeMap, BTreeSet};

/// The versions of one copy: path → content. A path that is absent has no file.
pub type Copy<H> = BTreeMap<String, H>;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Step {
    /// The server's version comes here.
    Pull,
    /// This copy's version goes to the server.
    Push,
    /// The server deleted it, and it is unchanged here.
    DeleteHere,
    /// Deleted here, and unchanged on the server.
    DeleteThere,
    /// Changed on both sides: merged when it is text whose changes do not touch, else both are kept and a person picks.
    Clash,
    /// Both copies already have the same version (or neither has one): only what was last synced is noted.
    Note,
}

/// The step for one path; `None` when nothing changed since the last round.
pub fn step<H: PartialEq>(synced: Option<&H>, here: Option<&H>, there: Option<&H>) -> Option<Step> {
    if here == there {
        return (synced != here).then_some(Step::Note);
    }
    Some(match (here, there) {
        (Some(_), None) if synced == here => Step::DeleteHere,
        (None, Some(_)) if synced == there => Step::DeleteThere,
        // deleted on one side but changed on the other, or new on one side: the content is kept
        (Some(_), None) => Step::Push,
        (None, _) => Step::Pull,
        _ if synced == here => Step::Pull,
        _ if synced == there => Step::Push,
        _ => Step::Clash,
    })
}

/// Fewer deletions than this are ordinary work, unless they are all a copy has.
const FEW: usize = 20;
/// This many are asked about whatever the size of the vault: a disk mounted inside it that is not there today.
const MANY: usize = 250;
/// A copy with this many files that would lose every one of them.
const ALL: usize = 5;

/// Whether `rel` is one of `places` or inside one: files and folders a copy has but could not read.
pub fn within<'a>(places: impl IntoIterator<Item = &'a String>, rel: &str) -> bool {
    places.into_iter().any(|p| p.is_empty() || rel == p || rel.strip_prefix(p.as_str()).is_some_and(|r| r.starts_with('/')))
}

#[derive(Debug, Default, PartialEq, Eq)]
pub struct Plan {
    pub steps: Vec<(String, Step)>,
    /// How many files the round would delete here and there, when that is too many to do unasked.
    pub wary: Option<(usize, usize)>,
}

impl Plan {
    /// The steps to do now: all of them, or without the deletions until a person agreed to them.
    pub fn allowed(&self, agreed: bool) -> impl Iterator<Item = &(String, Step)> {
        let hold = self.wary.is_some() && !agreed;
        self.steps.iter().filter(move |(_, s)| !(hold && matches!(s, Step::DeleteHere | Step::DeleteThere)))
    }
}

/// A round over every path any of the three knows, in order. `travels` leaves out what is never synced (this device's
/// caches, passwords and keys): such a path is not touched on either side.
pub fn plan<H: PartialEq>(synced: &Copy<H>, here: &Copy<H>, there: &Copy<H>, travels: impl Fn(&str) -> bool) -> Plan {
    let paths: BTreeSet<&String> = synced.keys().chain(here.keys()).chain(there.keys()).collect();
    let steps: Vec<(String, Step)> =
        paths.into_iter().filter(|p| travels(p)).filter_map(|p| step(synced.get(p), here.get(p), there.get(p)).map(|s| (p.clone(), s))).collect();
    let count = |what: Step| steps.iter().filter(|(_, s)| *s == what).count();
    let (gone_here, gone_there) = (count(Step::DeleteHere), count(Step::DeleteThere));
    let many = |n: usize, of: usize| (n >= FEW && n * 4 >= of) || n >= MANY || (n >= ALL && n == of);
    let wary = (many(gone_here, here.len()) || many(gone_there, there.len())).then_some((gone_here, gone_there));
    Plan { steps, wary }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn copy(files: &[(&str, u32)]) -> Copy<u32> {
        files.iter().map(|(p, v)| (p.to_string(), *v)).collect()
    }

    #[test]
    fn every_case_of_three_versions() {
        let s = |synced: u32, here: u32, there: u32| {
            let f = |v: u32| (v > 0).then_some(v);
            step(f(synced).as_ref(), f(here).as_ref(), f(there).as_ref())
        };
        assert_eq!(s(1, 1, 1), None);
        assert_eq!(s(1, 2, 1), Some(Step::Push), "changed here, offline or by another program");
        assert_eq!(s(1, 1, 2), Some(Step::Pull));
        assert_eq!(s(1, 2, 3), Some(Step::Clash));
        assert_eq!(s(1, 2, 2), Some(Step::Note), "the same change on both sides is no clash");
        assert_eq!(s(1, 0, 1), Some(Step::DeleteThere));
        assert_eq!(s(1, 1, 0), Some(Step::DeleteHere));
        assert_eq!(s(1, 0, 2), Some(Step::Pull), "a change wins over a deletion");
        assert_eq!(s(1, 2, 0), Some(Step::Push), "a change wins over a deletion");
        assert_eq!(s(1, 0, 0), Some(Step::Note));
        assert_eq!(s(0, 1, 0), Some(Step::Push), "never synced: new, not deleted there");
        assert_eq!(s(0, 0, 1), Some(Step::Pull));
        assert_eq!(s(0, 1, 2), Some(Step::Clash), "two different files under one name");
        assert_eq!(s(0, 1, 1), Some(Step::Note), "two full copies meeting for the first time");
    }

    /// Two copies and any changes to them: after one round both hold the same files, and no content was lost.
    #[test]
    fn a_round_makes_both_copies_equal_and_loses_nothing() {
        for n in 0..4u32.pow(3) {
            let (synced, here, there) = (n % 4, n / 4 % 4, n / 16);
            let one = |v: u32| if v > 0 { copy(&[("a", v)]) } else { Copy::new() };
            let (mut h, mut t) = (one(here), one(there));
            let mut kept = Vec::new();
            for (p, s) in plan(&one(synced), &h.clone(), &t.clone(), |_| true).steps {
                match s {
                    Step::Pull => drop(h.insert(p.clone(), t[&p])),
                    Step::Push => drop(t.insert(p.clone(), h[&p])),
                    Step::DeleteHere => drop(h.remove(&p)),
                    Step::DeleteThere => drop(t.remove(&p)),
                    Step::Clash => {
                        kept.push(h[&p]);
                        h.insert(p.clone(), t[&p]);
                    }
                    Step::Note => {}
                }
            }
            assert_eq!(h, t, "{synced} {here} {there}");
            for v in [here, there] {
                let lives = h.values().any(|x| *x == v) || kept.contains(&v);
                assert!(v == 0 || v == synced || lives, "{synced} {here} {there}: {v} was lost");
            }
        }
    }

    #[test]
    fn an_emptied_folder_deletes_nothing_until_a_person_agrees() {
        let names: Vec<String> = (0..100).map(|i| format!("n{i:03}.md")).collect();
        let all: Copy<u32> = names.iter().map(|n| (n.clone(), 1)).collect();
        let mut there = all.clone();
        there.insert("new.md".into(), 2);
        let p = plan(&all, &Copy::new(), &there, |_| true);
        assert_eq!(p.wary, Some((0, 100)));
        assert_eq!(p.allowed(false).collect::<Vec<_>>(), [&("new.md".to_string(), Step::Pull)], "the rest of the round goes on");
        assert_eq!(p.allowed(true).count(), 101);
        // a few files deleted in a small vault, and many in a large one, are ordinary
        assert_eq!(plan(&copy(&[("a", 1), ("b", 1)]), &Copy::new(), &copy(&[("a", 1), ("b", 1)]), |_| true).wary, None);
        let most: Copy<u32> = all.iter().skip(21).map(|(p, v)| (p.clone(), *v)).collect();
        assert_eq!(plan(&all, &most, &all, |_| true).wary, None);
        // every file of a small copy, and a big folder of a large one, are not
        let five: Copy<u32> = all.iter().take(5).map(|(p, v)| (p.clone(), *v)).collect();
        assert_eq!(plan(&five, &five, &Copy::new(), |_| true).wary, Some((5, 0)));
        let large: Copy<u32> = (0..5000).map(|i| (format!("{}/n{i}.md", if i < 300 { "disk" } else { "notes" }), 1)).collect();
        let without: Copy<u32> = large.iter().filter(|(p, _)| !p.starts_with("disk/")).map(|(p, v)| (p.clone(), *v)).collect();
        assert_eq!(plan(&large, &without, &large, |_| true).wary, Some((0, 300)));
    }

    #[test]
    fn what_never_travels_is_touched_on_neither_side() {
        let p = plan(&copy(&[("old/.env", 1)]), &copy(&[(".env", 1)]), &copy(&[("old/.env", 1), ("a.md", 1)]), |p| !p.ends_with(".env"));
        assert_eq!(p.steps, [("a.md".to_string(), Step::Pull)]);
    }
}
