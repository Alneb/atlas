//! The vault's day notes over a range of days, for a calendar (the Calendar plugin's daily-note layer): which days have
//! one (the day's log, `capture::day_log`), and the timed lines written in it — `- 10:00–11:00 Seminar` — drawn as that
//! day's events. Only a time *range* counts: a single time at the start of a line is a capture's timestamp
//! (`- 14:05 a thought`, capture.rs `format_entry`), not an event. Tasks (`- [ ]`) are the deadlines layer's.
use crate::config::Config;
use chrono::{Duration, NaiveDate};
use serde::Serialize;
use std::path::Path;

/// One day's note: its day, its path, and the timed lines in it.
#[derive(Debug, Serialize, PartialEq)]
pub struct DayNote {
    pub day: String,
    pub path: String,
    pub slots: Vec<Slot>,
}

/// A timed line of a day's note: `- 10:00–11:00 Seminar` → start, end, title, and its line (1-based).
#[derive(Debug, Serialize, PartialEq)]
pub struct Slot {
    pub start: String,
    pub end: String,
    pub title: String,
    pub line: u32,
}

/// The most days one call reads (a year view asks a month at a time; a range past this is cut).
pub const MOST_DAYS: i64 = 92;

/// The days from `from` to `to` (both included) that have a note, in order.
pub fn days(root: &Path, cfg: &Config, from: NaiveDate, to: NaiveDate) -> Vec<DayNote> {
    let last = to.min(from + Duration::days(MOST_DAYS - 1));
    let mut out = Vec::new();
    let mut d = from;
    while d <= last {
        let rel = crate::capture::day_log(cfg, d);
        if let Ok(text) = std::fs::read_to_string(root.join(&rel)) {
            out.push(DayNote { day: d.format("%Y-%m-%d").to_string(), path: rel, slots: slots(&text) });
        }
        let Some(next) = d.succ_opt() else { break };
        d = next;
    }
    out
}

/// The timed lines of a note: list items starting with a time range, outside code blocks and frontmatter.
pub fn slots(text: &str) -> Vec<Slot> {
    let mut fences = atlas_text::fence::Fences::default();
    let body = atlas_text::frontmatter::split(text).1;
    let body_from = text[..text.len() - body.len()].lines().count(); // the frontmatter's lines, fences included
    let mut out = Vec::new();
    for (i, raw) in text.lines().enumerate() {
        if i < body_from || fences.code(raw) {
            continue;
        }
        let t = raw.trim_start();
        let Some(rest) = t.strip_prefix("- ").or_else(|| t.strip_prefix("* ")) else { continue };
        if rest.starts_with('[') {
            continue; // a task
        }
        if let Some((start, end, title)) = time_range(rest) {
            out.push(Slot { start, end, title, line: i as u32 + 1 });
        }
    }
    out
}

/// `10:00-11:30 Title` (a hyphen or an en dash, `9:05` or `09:05`) → ("10:00", "11:30", "Title").
fn time_range(s: &str) -> Option<(String, String, String)> {
    let (tok, rest) = s.split_once(' ')?;
    let (a, b) = tok.split_once('–').or_else(|| tok.split_once('-'))?;
    let title = rest.trim();
    if title.is_empty() {
        return None;
    }
    Some((hm(a)?, hm(b)?, title.to_string()))
}

/// `9:05` / `09:05` → "09:05"; None for anything else.
fn hm(s: &str) -> Option<String> {
    let (h, m) = s.split_once(':')?;
    let (h, m): (u32, u32) = (h.parse().ok()?, m.parse().ok()?);
    (h < 24 && m < 60 && s.len() <= 5).then(|| format!("{h:02}:{m:02}"))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn only_a_time_range_on_a_list_line_is_a_slot() {
        let text = "---\ntags: [log]\n---\n# Monday\n- 10:00–11:30 Seminar on DMFT\n- 9:05-9:45 call Ana\n- 14:05 a captured thought\n- [ ] 10:00-11:00 a task\n```\n- 12:00-13:00 in code\n```\n* 16:00-17:00 Squash\n- 25:00-26:00 not a time\n- 10:00-11:00\n";
        let s = slots(text);
        let got: Vec<_> = s.iter().map(|x| (x.start.as_str(), x.end.as_str(), x.title.as_str(), x.line)).collect();
        assert_eq!(got, vec![("10:00", "11:30", "Seminar on DMFT", 5), ("09:05", "09:45", "call Ana", 6), ("16:00", "17:00", "Squash", 12)]);
    }

    #[test]
    fn the_days_with_a_note_in_a_range() {
        let t = tempfile::tempdir().unwrap();
        let cfg = Config { log_dir: "log".into(), ..Config::default() };
        let day = |d: u32| NaiveDate::from_ymd_opt(2026, 12, d).unwrap();
        for (d, text) in [(1, "- 10:00-11:00 Talk\n"), (3, "nothing timed\n")] {
            let rel = crate::capture::day_log(&cfg, day(d));
            std::fs::create_dir_all(t.path().join(&rel).parent().unwrap()).unwrap();
            std::fs::write(t.path().join(&rel), text).unwrap();
        }
        let got = days(t.path(), &cfg, day(1), day(4));
        assert_eq!(got.iter().map(|d| d.day.as_str()).collect::<Vec<_>>(), ["2026-12-01", "2026-12-03"]);
        assert_eq!(got[0].slots.len(), 1);
        assert!(got[1].slots.is_empty());
        assert!(days(t.path(), &cfg, day(4), day(1)).is_empty(), "an empty range");
    }
}
