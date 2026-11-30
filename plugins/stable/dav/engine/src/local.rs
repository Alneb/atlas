//! Local calendars: `.ics` files in a folder of the vault (an account card with `server = "local"`), no server at all.
//! The same calls as the CalDAV and Exchange clients (`remote::Remote` picks one), so pulling, editing, event notes,
//! reminders and time-blocking work on them unchanged.
//!
//! - **Files**: each `<folder>/<name>.ics` is one calendar (one VCALENDAR, every event in it): the file is the truth,
//!   readable by any other calendar app and synced like any vault file. A card whose folder holds no calendar yet gets
//!   `<folder>/<card name>.ics`, empty, on first use.
//! - **Addresses**: a calendar is `file:///<abs folder>/<name>/` (the `.ics` dropped, so the ids read `local/personal`),
//!   an event `<calendar>/<resource_name(uid)>` as on a CalDAV server. The ETag is a hash of the event's text; the
//!   collection's change tag is the file's size and modification time, so an unchanged file costs one `stat`.
//! - **Writes** read the file, swap one event (all its occurrences: the master and its overrides), and replace the
//!   file atomically (a temporary file renamed over it), keeping the calendar's own header (name, colour) and the
//!   time zones its events use.
use crate::caldav::{as_dir, Calendar, CollectionState, DavError, Delta, Existing, Outcome, Result};
use crate::ics::{self, Component, Line};
use crate::uid::resource_name;
use sha2::{Digest, Sha256};
use std::path::{Path, PathBuf};
use url::Url;

pub struct Client {
    /// the folder, absolute
    dir: PathBuf,
    /// `file:///<dir>/`
    base: Url,
    /// the card's name: the first calendar's file when the folder has none
    name: String,
}

fn setup(e: impl std::fmt::Display) -> DavError {
    DavError::Setup(e.to_string())
}

/// A folder setting as a vault-relative path: no `..`, no absolute path (a local calendar lives in the vault).
pub fn folder_of(setting: &str) -> std::result::Result<String, String> {
    let f = setting.trim().trim_matches('/').replace('\\', "/");
    let f = if f.is_empty() { "calendars".to_string() } else { f };
    if f.split('/').any(|p| p == ".." || p.is_empty()) || Path::new(&f).is_absolute() {
        return Err(format!("{setting:?} is not a folder of the vault (give one like calendars or notes/calendars)"));
    }
    Ok(f)
}

/// A file's name as a calendar name: `team-meetings` → `team meetings`.
fn name_of(stem: &str) -> String {
    stem.replace(['-', '_'], " ")
}

/// The ETag of one event's text.
fn etag(text: &str) -> String {
    format!("\"{}\"", &ics::hex(&Sha256::digest(text.as_bytes()))[..16])
}

/// The events of a calendar file, one calendar object per UID (as a subscription's), and the file's VCALENDAR.
fn objects(text: &str) -> Result<Vec<(String, String)>> {
    Ok(ics::split_invite(text).map_err(setup)?.into_iter().map(|i| (i.uid, i.ics)).collect())
}

/// The file's own calendar (its header: name, colour…) with its events and zones taken out; a new one when empty.
fn header(text: &str, name: &str) -> Component {
    let found = ics::parse(text).ok().and_then(|all| all.into_iter().find(|c| c.name == "VCALENDAR"));
    let mut cal = found.unwrap_or_else(|| Component { name: "VCALENDAR".into(), ..Component::default() });
    cal.subs.clear();
    cal.props.retain(|l| l.name != "METHOD");
    if cal.prop("VERSION").is_none() {
        cal.props.insert(0, Line { name: "VERSION".into(), params: vec![], value: "2.0".into() });
    }
    if cal.prop("PRODID").is_none() {
        cal.props.insert(1, Line { name: "PRODID".into(), params: vec![], value: ics::PRODID.into() });
    }
    if cal.prop("X-WR-CALNAME").is_none() {
        cal.props.push(Line { name: "X-WR-CALNAME".into(), params: vec![], value: ics::escape(name) });
    }
    cal
}

/// One calendar file written from its header and its events (each a calendar object's text): every event's
/// components, the time zones once each.
pub fn assemble(mut cal: Component, events: &[(String, String)]) -> Result<String> {
    let mut zones: Vec<String> = Vec::new();
    for (_, text) in events {
        for obj in ics::parse(text).map_err(setup)?.into_iter().filter(|c| c.name == "VCALENDAR") {
            for sub in obj.subs {
                if sub.name == "VTIMEZONE" {
                    let tzid = sub.text("TZID").unwrap_or_default();
                    if zones.contains(&tzid) {
                        continue;
                    }
                    zones.push(tzid);
                    // time zones first, as other programs expect them before the events that use them
                    let at = cal.subs.iter().take_while(|c| c.name == "VTIMEZONE").count();
                    cal.subs.insert(at, sub);
                } else {
                    cal.subs.push(sub);
                }
            }
        }
    }
    Ok(cal.write())
}

/// Writes a file whole, through a temporary file renamed over it (a crash never leaves half a calendar).
fn replace_file(path: &Path, text: &str) -> Result<()> {
    if let Some(d) = path.parent() {
        std::fs::create_dir_all(d).map_err(|e| setup(format!("{}: {e}", d.display())))?;
    }
    let tmp = path.with_extension("ics.atlas-tmp");
    std::fs::write(&tmp, text).map_err(|e| setup(format!("{}: {e}", tmp.display())))?;
    std::fs::rename(&tmp, path).map_err(|e| setup(format!("{}: {e}", path.display())))
}

impl Client {
    /// The card's folder (vault-relative, `calendars` when empty) under the vault.
    pub fn new(folder: &str, name: &str) -> Result<Client> {
        Self::at(&crate::conf::vault_root(), folder, name)
    }

    /// The same under another root (tests).
    pub fn at(root: &Path, folder: &str, name: &str) -> Result<Client> {
        let dir = root.join(folder_of(folder).map_err(setup)?);
        let base = Url::from_directory_path(&dir).map_err(|_| setup(format!("{} is not a folder path", dir.display())))?;
        Ok(Client { dir, base, name: name.to_string() })
    }

    pub fn base(&self) -> &Url {
        &self.base
    }

    /// A calendar's file: `file:///…/personal/` → `…/personal.ics`.
    fn file(&self, coll: &Url) -> Result<PathBuf> {
        let stem = as_dir(coll.clone()).path_segments().and_then(|s| s.rev().nth(1).map(str::to_string)).unwrap_or_default();
        let stem = percent(&stem);
        if stem.is_empty() || stem.contains('/') {
            return Err(setup(format!("{coll} is not a local calendar")));
        }
        Ok(self.dir.join(format!("{stem}.ics")))
    }

    /// A calendar's address from its file's stem.
    fn coll(&self, stem: &str) -> Result<Url> {
        self.base.join(&format!("{}/", stem.replace('%', "%25").replace('#', "%23").replace('?', "%3F"))).map_err(setup)
    }

    /// The calendar an event's address is in, and the event's resource name.
    fn split(&self, href: &Url) -> Result<(Url, String)> {
        let name = href.path_segments().and_then(|mut s| s.next_back().map(str::to_string)).unwrap_or_default();
        let coll = href.join("./").map_err(setup)?;
        Ok((coll, percent(&name)))
    }

    fn read(&self, coll: &Url) -> Result<(PathBuf, String)> {
        let path = self.file(coll)?;
        match std::fs::read_to_string(&path) {
            Ok(t) => Ok((path, t)),
            Err(e) if e.kind() == std::io::ErrorKind::NotFound => Err(DavError::Status { what: format!("the calendar {}", path.display()), code: 404, body: "the file is gone".into() }),
            Err(e) => Err(setup(format!("{}: {e}", path.display()))),
        }
    }

    /// Every `.ics` of the folder as a calendar (its X-WR-CALNAME, else the file's name; X-APPLE-CALENDAR-COLOR as
    /// its colour). A folder with none gets the card's first, empty.
    pub fn discover(&self) -> Result<Vec<Calendar>> {
        let mut files = self.files();
        if files.is_empty() {
            let stem: String = self.name.chars().map(|c| if c.is_alphanumeric() || "-_ ".contains(c) { c } else { '-' }).collect();
            let stem = if stem.trim().is_empty() { "calendar".to_string() } else { stem.trim().to_string() };
            let path = self.dir.join(format!("{stem}.ics"));
            eprintln!("dav: local calendar folder {} has no calendar yet; making {}", self.dir.display(), path.display());
            replace_file(&path, &header("", &name_of(&stem)).write())?;
            files = self.files();
        }
        let mut out = Vec::new();
        for stem in files {
            let text = std::fs::read_to_string(self.dir.join(format!("{stem}.ics"))).unwrap_or_default();
            let cal = ics::parse(&text).ok().and_then(|all| all.into_iter().find(|c| c.name == "VCALENDAR"));
            let name = cal.as_ref().and_then(|c| c.text("X-WR-CALNAME")).unwrap_or_else(|| name_of(&stem));
            let color = cal.as_ref().and_then(|c| c.text("X-APPLE-CALENDAR-COLOR")).filter(|c| c.starts_with('#')).map(|c| c.chars().take(7).collect());
            let writable = std::fs::metadata(self.dir.join(format!("{stem}.ics"))).map(|m| !m.permissions().readonly()).unwrap_or(false);
            out.push(Calendar { url: self.coll(&stem)?.to_string(), name, color, components: vec!["VEVENT".into()], writable, alarm: None, alarm_day: None });
        }
        Ok(out)
    }

    /// The stems of the folder's `.ics` files, sorted (hidden ones and our temporary files left out).
    fn files(&self) -> Vec<String> {
        let mut out: Vec<String> = std::fs::read_dir(&self.dir)
            .map(|rd| {
                rd.flatten()
                    .filter_map(|e| {
                        let n = e.file_name().to_string_lossy().into_owned();
                        let stem = n.strip_suffix(".ics")?.to_string();
                        (!stem.starts_with('.') && e.path().is_file()).then_some(stem)
                    })
                    .collect()
            })
            .unwrap_or_default();
        out.sort();
        out
    }

    /// The change tag: the file's size and modification time (no sync-token: the ETag listing decides the rest).
    pub fn state(&self, coll: &Url) -> Result<CollectionState> {
        let m = std::fs::metadata(self.file(coll)?).map_err(setup)?;
        let at = m.modified().ok().and_then(|t| t.duration_since(std::time::UNIX_EPOCH).ok()).map_or(0, |d| d.as_nanos());
        Ok((Some(format!("{}-{at}", m.len())), None))
    }

    pub fn changes(&self, _coll: &Url, _token: &str) -> Result<Delta> {
        Err(setup("a local calendar has no sync-token"))
    }

    /// Every event of the file with its address and ETag.
    fn all(&self, coll: &Url) -> Result<Vec<(String, Option<String>, String)>> {
        let coll = as_dir(coll.clone());
        let (_, text) = self.read(&coll)?;
        objects(&text)?
            .into_iter()
            .map(|(uid, obj)| Ok((coll.join(&resource_name(&uid)).map_err(setup)?.to_string(), Some(etag(&obj)), obj)))
            .collect()
    }

    pub fn listing(&self, coll: &Url) -> Result<Vec<(String, Option<String>)>> {
        Ok(self.all(coll)?.into_iter().map(|(h, e, _)| (h, e)).collect())
    }

    pub fn multiget(&self, coll: &Url, hrefs: &[String], _card: bool) -> Result<Vec<(String, Option<String>, String)>> {
        Ok(self.all(coll)?.into_iter().filter(|(h, _, _)| hrefs.contains(h)).collect())
    }

    pub fn fetch(&self, href: &Url) -> Result<Option<(Option<String>, String)>> {
        let (coll, _) = self.split(href)?;
        Ok(self.all(&coll)?.into_iter().find(|(h, _, _)| h == href.as_str()).map(|(_, e, t)| (e, t)))
    }

    /// Puts one event (a calendar object's text) at its address: in place of the one there, else added. `if_match`:
    /// its ETag must still be the one read (`*`: anything), else 412.
    pub fn write(&self, href: &Url, text: &str, if_match: Option<&str>) -> Result<Option<String>> {
        let (coll, _) = self.split(href)?;
        let (path, old) = self.read(&coll)?;
        let mut events = objects(&old)?;
        let new_uid = objects(text)?.into_iter().next().map(|(u, _)| u).ok_or_else(|| setup("the event to write has no VEVENT"))?;
        let at = events.iter().position(|(u, _)| coll.join(&resource_name(u)).is_ok_and(|h| &h == href));
        match (at, if_match) {
            (Some(i), Some(m)) if m != "*" && etag(&events[i].1) != m => {
                return Err(DavError::Status { what: format!("PUT {href}"), code: 412, body: "the event changed meanwhile".into() });
            }
            (Some(i), _) => events[i] = (new_uid, text.to_string()),
            (None, Some(m)) if m != "*" => return Err(DavError::Status { what: format!("PUT {href}"), code: 412, body: "the event is gone".into() }),
            (None, _) => events.push((new_uid, text.to_string())),
        }
        replace_file(&path, &assemble(header(&old, &self.name), &events)?)?;
        Ok(Some(etag(text)))
    }

    /// Takes an event out of its file; false when it was not there.
    pub fn erase(&self, href: &Url, _etag: Option<&str>) -> Result<bool> {
        let (coll, _) = self.split(href)?;
        let (path, old) = self.read(&coll)?;
        let mut events = objects(&old)?;
        let before = events.len();
        events.retain(|(u, _)| coll.join(&resource_name(u)).map_or(true, |h| &h != href));
        if events.len() == before {
            return Ok(false);
        }
        replace_file(&path, &assemble(header(&old, &self.name), &events)?)?;
        Ok(true)
    }

    pub fn find_uid(&self, cal: &Url, uid: &str) -> Result<Option<(Url, Option<String>, String)>> {
        let href = as_dir(cal.clone()).join(&resource_name(uid)).map_err(setup)?;
        Ok(self.fetch(&href)?.map(|(etag, text)| (href, etag, text)))
    }

    /// As the other clients': added under its UID, kept, or updated when its X-ATLAS-HASH differs.
    pub fn upsert(&self, cal: &Url, uid: &str, text: &str, hash: Option<&str>, existing: Existing) -> Result<(Outcome, Url)> {
        let href = as_dir(cal.clone()).join(&resource_name(uid)).map_err(setup)?;
        match self.fetch(&href)? {
            None => {
                self.write(&href, text, None)?;
                Ok((Outcome::Added, href))
            }
            Some((etag, old)) => {
                if existing == Existing::Keep || hash.is_some_and(|h| ics::unfold(&old).contains(&format!("X-ATLAS-HASH:{h}"))) {
                    return Ok((Outcome::Unchanged, href));
                }
                self.write(&href, text, etag.as_deref().or(Some("*")))?;
                Ok((Outcome::Updated, href))
            }
        }
    }

    pub fn remove(&self, cal: &Url, uid: &str) -> Result<bool> {
        let href = as_dir(cal.clone()).join(&resource_name(uid)).map_err(setup)?;
        self.erase(&href, None)
    }
}

/// A path segment's percent-escapes decoded (`My%20calendar` → `My calendar`).
fn percent(s: &str) -> String {
    url::form_urlencoded::parse(format!("x={}", s.replace('+', "%2B")).as_bytes()).next().map(|(_, v)| v.into_owned()).unwrap_or_default()
}

#[cfg(test)]
mod tests {
    use super::*;

    fn dir() -> PathBuf {
        use std::sync::atomic::{AtomicU32, Ordering};
        static N: AtomicU32 = AtomicU32::new(0);
        let p = std::env::temp_dir().join(format!("atlas-dav-local-{}-{}", std::process::id(), N.fetch_add(1, Ordering::Relaxed)));
        std::fs::create_dir_all(&p).unwrap();
        p
    }

    const EV: &str = "BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:x\r\nBEGIN:VTIMEZONE\r\nTZID:Europe/Paris\r\nBEGIN:STANDARD\r\nDTSTART:19701025T030000\r\nTZOFFSETFROM:+0200\r\nTZOFFSETTO:+0100\r\nEND:STANDARD\r\nEND:VTIMEZONE\r\nBEGIN:VEVENT\r\nUID:u1@example.org\r\nDTSTAMP:20261130T100000Z\r\nSUMMARY:Seminar\r\nDTSTART;TZID=Europe/Paris:20261202T140000\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n";

    #[test]
    fn folders_stay_inside_the_vault() {
        assert_eq!(folder_of("").unwrap(), "calendars");
        assert_eq!(folder_of("/notes/cal/").unwrap(), "notes/cal");
        assert!(folder_of("../elsewhere").is_err());
        assert!(folder_of("a//b").is_err());
    }

    #[test]
    fn an_empty_folder_gets_a_calendar_and_events_round_trip_through_the_file() {
        let root = dir();
        let c = Client::at(&root, "calendars", "personal").unwrap();
        let cals = c.discover().unwrap();
        assert_eq!(cals.len(), 1, "{cals:?}");
        assert!(root.join("calendars/personal.ics").is_file(), "the card's first calendar is made");
        assert!(cals[0].writable && cals[0].url.ends_with("/calendars/personal/"));
        let coll = Url::parse(&cals[0].url).unwrap();
        let (st0, _) = c.state(&coll).unwrap();

        // added, read back, listed with an ETag
        let (o, href) = c.upsert(&coll, "u1@example.org", EV, None, Existing::Update).unwrap();
        assert_eq!(o, Outcome::Added);
        let file = std::fs::read_to_string(root.join("calendars/personal.ics")).unwrap();
        assert!(file.contains("X-WR-CALNAME:personal") && file.contains("SUMMARY:Seminar") && file.contains("TZID:Europe/Paris"));
        assert_eq!(file.matches("BEGIN:VCALENDAR").count(), 1, "one calendar per file");
        let listed = c.listing(&coll).unwrap();
        assert_eq!(listed.len(), 1);
        assert_eq!(listed[0].0, href.to_string());
        assert_ne!(c.state(&coll).unwrap().0, st0, "a write moves the change tag");

        // updated in place (the zone once), an old ETag refused
        let old_tag = listed[0].1.clone().unwrap();
        let ev2 = EV.replace("Seminar", "Seminar (room 3)");
        assert_eq!(c.upsert(&coll, "u1@example.org", &ev2, None, Existing::Update).unwrap().0, Outcome::Updated);
        let file = std::fs::read_to_string(root.join("calendars/personal.ics")).unwrap();
        assert!(file.contains("Seminar (room 3)") && file.matches("BEGIN:VTIMEZONE").count() == 1 && file.matches("BEGIN:VEVENT").count() == 1);
        assert!(matches!(c.write(&href, EV, Some(&old_tag)), Err(DavError::Status { code: 412, .. })));

        // a second calendar beside it, then the event removed
        std::fs::write(root.join("calendars/work-meetings.ics"), "BEGIN:VCALENDAR\r\nVERSION:2.0\r\nX-APPLE-CALENDAR-COLOR:#ff8800FF\r\nEND:VCALENDAR\r\n").unwrap();
        let cals = c.discover().unwrap();
        assert_eq!(cals.iter().map(|c| (c.name.as_str(), c.color.as_deref())).collect::<Vec<_>>(), [("personal", None), ("work meetings", Some("#ff8800"))]);
        assert!(c.remove(&coll, "u1@example.org").unwrap());
        assert!(!c.remove(&coll, "u1@example.org").unwrap());
        assert!(c.listing(&coll).unwrap().is_empty());
        let _ = std::fs::remove_dir_all(root);
    }
}
