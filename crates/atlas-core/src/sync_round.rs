//! One round of Atlas's own sync: this copy and the server's listed, the steps decided (sync_plan.rs), each carried out
//! on its own. The disk ([`Near`]) and the network ([`Far`]) are traits, so the order of things and what a round does
//! when it is cut off are tested without either.
//!
//! - **Content first, deletions last**: a renamed file is there under its new name before the old one goes.
//! - **Every change says what it replaces.** A file edited since the listing is left for the next round, on both sides.
//! - **What was last synced is noted per file, after it is done.** A round cut off anywhere is taken up by the next one:
//!   a file already carried is then the same on both sides.
//! - **A clash loses nothing**: this copy's version is set aside first, then the server's put in place.
use crate::sync_plan::{plan as make_plan, Copy, Step};

/// What a change asked of one side came to.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Did {
    Done,
    /// The file is no longer the version the round listed: nothing was changed.
    Changed,
}

pub type Outcome<T> = std::result::Result<T, String>;

/// The server's copy.
pub trait Far<H> {
    /// A version brought here, not yet in its place.
    type Parcel;
    fn list(&self) -> Outcome<Copy<H>>;
    /// Brings `version` of `path`; `None` when the server has another one by now.
    fn fetch(&self, path: &str, version: &H) -> Outcome<Option<Self::Parcel>>;
    /// Puts this copy's `version` of `path` on the server in place of `was` (`None`: no file).
    fn send(&self, path: &str, version: &H, was: Option<&H>) -> Outcome<Did>;
    fn delete(&self, path: &str, was: &H) -> Outcome<Did>;
}

/// This device's copy.
pub trait Near<H> {
    type Parcel;
    fn list(&self) -> Outcome<Copy<H>>;
    /// Puts what was fetched in the place of `was` (`None`: no file).
    fn place(&self, path: &str, parcel: Self::Parcel, was: Option<&H>) -> Outcome<Did>;
    /// Keeps the version here beside the file, before the server's takes its place.
    fn set_aside(&self, path: &str, was: &H) -> Outcome<Did>;
    /// Deletes the file, into the vault's trash.
    fn delete(&self, path: &str, was: &H) -> Outcome<Did>;
    /// What both copies now have of `path`, kept across a restart (`None`: no file).
    fn note(&self, path: &str, version: Option<&H>) -> Outcome<()>;
}

/// What a person said about the deletions a round before this one held back.
#[derive(Debug, Clone, Copy, Default, PartialEq, Eq)]
pub enum Said {
    #[default]
    Nothing,
    /// Do them, as long as they are no more than those shown: this many here, this many on the server.
    Delete(usize, usize),
    /// Bring the files back where they are gone.
    Keep,
}

/// What a round did.
#[derive(Debug, Default, PartialEq, Eq)]
pub struct Report {
    pub brought: usize,
    pub sent: usize,
    pub deleted: usize,
    /// Changed on both sides: this copy's version is beside the file, to be merged or picked.
    pub clashes: Vec<String>,
    /// Edited while the round ran: the next one takes them.
    pub later: usize,
    /// What could not be done, and why; the rest of the round went on.
    pub failed: Vec<(String, String)>,
    /// The deletions not done until a person agrees: how many here, how many on the server.
    pub wary: Option<(usize, usize)>,
}

/// This many failures in a row and the round stops: the server is gone, or the disk is full.
const GIVE_UP: usize = 3;

/// Runs a round. `synced`: what both copies last had, changed as files are done. `said`: the answer to a round with
/// many deletions. An error means a copy could not be listed, and nothing was touched.
pub fn round<H, F, N>(near: &N, far: &F, synced: &mut Copy<H>, said: Said, travels: impl Fn(&str) -> bool) -> Outcome<Report>
where
    H: Clone + PartialEq,
    F: Far<H>,
    N: Near<H, Parcel = F::Parcel>,
{
    // the server first: a file saved here while its list travels is then seen as changed here, not as missing there
    let there = far.list()?;
    let here = near.list()?;
    let deletes = |s: &Step| matches!(s, Step::DeleteHere | Step::DeleteThere);
    let mut plan = make_plan(synced, &here, &there, &travels);
    if said == Said::Keep && plan.wary.is_some() {
        // as if never synced: a file only one copy has is new to the other
        for (path, _) in plan.steps.iter().filter(|(_, s)| deletes(s)) {
            synced.remove(path);
        }
        plan = make_plan(synced, &here, &there, &travels);
    }
    let agreed = matches!((said, plan.wary), (Said::Delete(h, t), Some((here, there))) if here <= h && there <= t);
    let mut report = Report { wary: plan.wary.filter(|_| !agreed), ..Report::default() };
    let (last, first): (Vec<_>, Vec<_>) = plan.allowed(agreed).partition(|(_, s)| deletes(s));
    let mut in_a_row = 0;
    for (path, step) in first.into_iter().chain(last) {
        let (h, t) = (here.get(path), there.get(path));
        match one(near, far, path, *step, h, t) {
            Ok(Did::Changed) => {
                in_a_row = 0;
                report.later += 1;
            }
            Ok(Did::Done) => {
                in_a_row = 0;
                let now = match step {
                    Step::Push | Step::DeleteThere => h,
                    _ => t,
                };
                match step {
                    Step::Pull => report.brought += 1,
                    Step::Push => report.sent += 1,
                    Step::DeleteHere | Step::DeleteThere => report.deleted += 1,
                    Step::Clash => report.clashes.push(path.clone()),
                    Step::Note => {}
                }
                match now {
                    Some(v) => synced.insert(path.clone(), v.clone()),
                    None => synced.remove(path),
                };
                // not noted: the next round finds both sides equal and notes it then
                if let Err(e) = near.note(path, now) {
                    report.failed.push((path.clone(), e));
                }
            }
            Err(e) => {
                report.failed.push((path.clone(), e));
                in_a_row += 1;
                if in_a_row == GIVE_UP {
                    break;
                }
            }
        }
    }
    Ok(report)
}

/// One file's step.
fn one<H, F, N>(near: &N, far: &F, path: &str, step: Step, here: Option<&H>, there: Option<&H>) -> Outcome<Did>
where
    F: Far<H>,
    N: Near<H, Parcel = F::Parcel>,
{
    match (step, here, there) {
        (Step::Pull, _, Some(t)) => match far.fetch(path, t)? {
            Some(parcel) => near.place(path, parcel, here),
            None => Ok(Did::Changed),
        },
        (Step::Push, Some(h), _) => far.send(path, h, there),
        (Step::DeleteHere, Some(h), _) => near.delete(path, h),
        (Step::DeleteThere, _, Some(t)) => far.delete(path, t),
        (Step::Clash, Some(h), Some(t)) => match far.fetch(path, t)? {
            // fetched before anything here is touched: a lost connection leaves the file as it was
            Some(parcel) => match near.set_aside(path, h)? {
                Did::Done => near.place(path, parcel, here),
                Did::Changed => Ok(Did::Changed),
            },
            None => Ok(Did::Changed),
        },
        (Step::Note, ..) => Ok(Did::Done),
        // the plan gives each step the versions it needs
        _ => Err("the plan does not fit the file".into()),
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::cell::{Cell, RefCell};
    use std::collections::BTreeSet;

    /// A small generator (xorshift): the same runs every time.
    struct Dice(Cell<u64>);
    impl Dice {
        fn roll(&self, n: u64) -> u64 {
            let mut x = self.0.get();
            x ^= x << 13;
            x ^= x >> 7;
            x ^= x << 17;
            self.0.set(x);
            x % n
        }
    }

    struct Server<'a> {
        files: &'a RefCell<Copy<u64>>,
        dice: &'a Dice,
        /// one call in this many fails, half of them after the change was made (its answer lost); 0: none
        fails: u64,
    }
    impl Server<'_> {
        fn call<T>(&self, op: impl FnOnce() -> T) -> Outcome<T> {
            if self.fails > 0 && self.dice.roll(self.fails) == 0 {
                if self.dice.roll(2) == 0 {
                    op();
                }
                return Err("no answer".into());
            }
            Ok(op())
        }
    }
    impl Far<u64> for Server<'_> {
        type Parcel = u64;
        fn list(&self) -> Outcome<Copy<u64>> {
            Ok(self.files.borrow().clone())
        }
        fn fetch(&self, path: &str, v: &u64) -> Outcome<Option<u64>> {
            self.call(|| self.files.borrow().get(path).copied().filter(|x| x == v))
        }
        fn send(&self, path: &str, v: &u64, was: Option<&u64>) -> Outcome<Did> {
            self.call(|| {
                let mut f = self.files.borrow_mut();
                if f.get(path) != was {
                    return Did::Changed;
                }
                f.insert(path.into(), *v);
                Did::Done
            })
        }
        fn delete(&self, path: &str, was: &u64) -> Outcome<Did> {
            self.call(|| {
                let mut f = self.files.borrow_mut();
                if f.get(path) != Some(was) {
                    return Did::Changed;
                }
                f.remove(path);
                Did::Done
            })
        }
    }

    #[derive(Default)]
    struct Device {
        files: RefCell<Copy<u64>>,
        aside: RefCell<BTreeSet<u64>>,
        noted: RefCell<Copy<u64>>,
        /// an edit that lands in the middle of the next round, after the listing
        meanwhile: RefCell<Option<(String, u64)>>,
    }
    impl Device {
        fn is(&self, path: &str, was: Option<&u64>) -> bool {
            self.files.borrow().get(path) == was
        }
    }
    impl Near<u64> for Device {
        type Parcel = u64;
        fn list(&self) -> Outcome<Copy<u64>> {
            let listed = self.files.borrow().clone();
            if let Some((p, v)) = self.meanwhile.take() {
                self.files.borrow_mut().insert(p, v);
            }
            Ok(listed)
        }
        fn place(&self, path: &str, parcel: u64, was: Option<&u64>) -> Outcome<Did> {
            if !self.is(path, was) {
                return Ok(Did::Changed);
            }
            self.files.borrow_mut().insert(path.into(), parcel);
            Ok(Did::Done)
        }
        fn set_aside(&self, path: &str, was: &u64) -> Outcome<Did> {
            if !self.is(path, Some(was)) {
                return Ok(Did::Changed);
            }
            self.aside.borrow_mut().insert(*was);
            Ok(Did::Done)
        }
        fn delete(&self, path: &str, was: &u64) -> Outcome<Did> {
            if !self.is(path, Some(was)) {
                return Ok(Did::Changed);
            }
            self.files.borrow_mut().remove(path);
            Ok(Did::Done)
        }
        fn note(&self, path: &str, v: Option<&u64>) -> Outcome<()> {
            match v {
                Some(v) => self.noted.borrow_mut().insert(path.into(), *v),
                None => self.noted.borrow_mut().remove(path),
            };
            Ok(())
        }
    }

    /// Three devices and a server, edited at random, the connection failing often: once left in peace all have the same
    /// files, and no version anyone wrote was lost unless a later edit or a deletion of that very version replaced it.
    #[test]
    fn devices_left_in_peace_end_up_equal_and_no_edit_is_lost() {
        for seed in 1..=3000u64 {
            let dice = Dice(Cell::new(seed.wrapping_mul(0x9E37_79B9_7F4A_7C15)));
            let server = RefCell::new(Copy::new());
            let devices: [Device; 3] = Default::default();
            // every version still owed to its writer: written, and not replaced since by someone who had seen it
            let mut owed: BTreeSet<u64> = BTreeSet::new();
            let mut next = 0;
            for _ in 0..40 {
                let d = &devices[dice.roll(3) as usize];
                let path = format!("f{}", dice.roll(4));
                match dice.roll(10) {
                    0..=3 => {
                        next += 1;
                        if let Some(old) = d.files.borrow_mut().insert(path, next) {
                            owed.remove(&old);
                        }
                        owed.insert(next);
                    }
                    4 => {
                        if let Some(old) = d.files.borrow_mut().remove(&path) {
                            owed.remove(&old);
                        }
                    }
                    5 => {
                        // edited while the round runs
                        next += 1;
                        if let Some(old) = d.files.borrow().get(&path) {
                            owed.remove(old);
                        }
                        owed.insert(next);
                        *d.meanwhile.borrow_mut() = Some((path, next));
                        sync(d, &server, &dice, 4);
                    }
                    _ => sync(d, &server, &dice, 4),
                }
            }
            for _ in 0..3 {
                devices.iter().for_each(|d| sync(d, &server, &dice, 0));
            }
            let at_rest = server.borrow().clone();
            for d in &devices {
                assert_eq!(*d.files.borrow(), at_rest, "seed {seed}");
                assert_eq!(*d.noted.borrow(), at_rest, "seed {seed}");
            }
            for v in owed {
                let lives = at_rest.values().any(|x| *x == v) || devices.iter().any(|d| d.aside.borrow().contains(&v));
                assert!(lives, "seed {seed}: version {v} was lost");
            }
        }
    }

    /// A round from what was noted, as after a restart.
    fn sync(d: &Device, server: &RefCell<Copy<u64>>, dice: &Dice, fails: u64) {
        let mut synced = d.noted.borrow().clone();
        round(d, &Server { files: server, dice, fails }, &mut synced, Said::Nothing, |_| true).unwrap();
        assert_eq!(synced, *d.noted.borrow());
    }

    #[test]
    fn a_server_that_is_gone_ends_the_round_early() {
        let d = Device::default();
        (0..50).for_each(|i| {
            d.files.borrow_mut().insert(format!("n{i}"), i);
        });
        let dice = Dice(Cell::new(7));
        let server = RefCell::default();
        let r = round(&d, &Server { files: &server, dice: &dice, fails: 1 }, &mut Copy::new(), Said::Nothing, |_| true).unwrap();
        assert_eq!((r.failed.len(), r.sent), (GIVE_UP, 0));
    }

    #[test]
    fn an_unmounted_vault_empties_nothing() {
        let all: Copy<u64> = (0..50).map(|i| (format!("n{i}"), i)).collect();
        let server = RefCell::new(all.clone());
        let dice = Dice(Cell::new(7));
        let far = Server { files: &server, dice: &dice, fails: 0 };
        let r = round(&Device::default(), &far, &mut all.clone(), Said::Nothing, |_| true).unwrap();
        assert_eq!((r.wary, r.deleted, server.borrow().len()), (Some((0, 50)), 0, 50));
        // yes to fewer than there are now is no yes to these
        let r = round(&Device::default(), &far, &mut all.clone(), Said::Delete(0, 49), |_| true).unwrap();
        assert_eq!((r.wary, r.deleted), (Some((0, 50)), 0));
        let back = Device::default();
        let r = round(&back, &far, &mut all.clone(), Said::Keep, |_| true).unwrap();
        assert_eq!((r.wary, r.deleted, r.brought), (None, 0, 50), "kept: brought back here");
        assert_eq!((back.list().unwrap(), server.borrow().clone()), (all.clone(), all.clone()));
        let r = round(&Device::default(), &far, &mut all.clone(), Said::Delete(0, 50), |_| true).unwrap();
        assert_eq!((r.wary, r.deleted, server.borrow().len()), (None, 50, 0), "a person agreed");
    }
}
