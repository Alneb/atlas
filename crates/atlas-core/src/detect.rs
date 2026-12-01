//! Runtime suggestions for settings (shape-based discovery, nothing hardcoded): installed fonts, snippet
//! files, VS Code themes. Shown as choices next to the free-text field. (A plugin's own settings suggest through its
//! helper: `suggest` on a `[[setting]]` — the Claude plugin's commands and accounts.)
use crate::api::{Suggestion, Suggestions};
use std::collections::BTreeMap;
use std::path::Path;
use std::process::{Command, Stdio};
use std::time::Duration;

/// stdout of a short command, or None if it fails or takes longer than `limit`.
fn quick(cmd: &Path, args: &[&str], limit: Duration) -> Option<String> {
    let mut child =
        Command::new(cmd).args(args).stdin(Stdio::null()).stdout(Stdio::piped()).stderr(Stdio::null()).spawn().ok()?;
    let start = std::time::Instant::now();
    loop {
        match child.try_wait().ok()? {
            Some(st) if st.success() => break,
            Some(_) => return None,
            None if start.elapsed() > limit => {
                let _ = child.kill();
                return None;
            }
            None => std::thread::sleep(Duration::from_millis(20)),
        }
    }
    let mut out = String::new();
    std::io::Read::read_to_string(&mut child.stdout.take()?, &mut out).ok()?;
    Some(out)
}

/// Installed font families, monospace ones only when `mono`: fontconfig's list where there is one (Linux), else
/// the system's font folders read by typst-kit (Windows and macOS have no `fc-list`).
pub fn fonts(mono: bool) -> Vec<Suggestion> {
    let args: &[&str] = if mono { &[":spacing=mono", "family"] } else { &[":", "family"] };
    let fams: Vec<String> = match quick(Path::new("fc-list"), args, Duration::from_secs(4)) {
        Some(text) => text.lines().filter_map(|l| l.split(',').next()).map(str::to_string).collect(),
        None => scanned_fonts(mono),
    };
    families(fams).into_iter().map(|f| Suggestion { value: f.clone(), label: f }).collect()
}

/// The families of the fonts in the system's folders (typst-kit's scan, as Typst documents find them).
fn scanned_fonts(mono: bool) -> Vec<String> {
    typst_kit::fonts::system()
        .filter(|(_, info)| !mono || info.flags.contains(typst::text::FontFlags::MONOSPACE))
        .map(|(_, info)| info.family)
        .collect()
}

/// Trimmed, hidden ones (`.SF NS`) left out, sorted and each once whatever its case.
fn families(list: Vec<String>) -> Vec<String> {
    let mut fams: Vec<String> =
        list.into_iter().map(|f| f.trim().to_string()).filter(|f| !f.is_empty() && !f.starts_with('.')).collect();
    fams.sort_by_key(|f| f.to_lowercase());
    fams.dedup_by(|a, b| a.eq_ignore_ascii_case(b));
    fams
}

/// The serif fonts the interface carries itself (ui/src/main.ts), first for notes: they work on every device.
fn bundled_prose() -> Vec<Suggestion> {
    ["Literata", "Source Serif 4"].into_iter().map(|f| Suggestion { value: f.into(), label: format!("{f} (built in)") }).collect()
}

/// [`suggestions`] reused for 5 minutes: it lists every installed font and snippet file.
pub fn suggestions_cached() -> Suggestions {
    use std::sync::Mutex;
    static CACHE: Mutex<Option<(std::time::Instant, Suggestions)>> = Mutex::new(None);
    let mut c = CACHE.lock().unwrap_or_else(|e| e.into_inner());
    if let Some((at, v)) = c.as_ref() {
        if at.elapsed() < Duration::from_secs(300) {
            return v.clone();
        }
    }
    let v = suggestions();
    *c = Some((std::time::Instant::now(), v.clone()));
    v
}

/// Suggestions per dotted setting path, for the Settings pane.
pub fn suggestions() -> Suggestions {
    let (mono, all, (snip, vars)) = std::thread::scope(|s| {
        let m = s.spawn(|| fonts(true));
        let a = s.spawn(|| fonts(false));
        let sn = s.spawn(crate::snippets::discover);
        (
            m.join().unwrap_or_default(),
            a.join().unwrap_or_default(),
            sn.join().unwrap_or_default(),
        )
    });
    BTreeMap::from([
        ("latex.snippets_file".to_string(), snip),
        ("latex.variables_file".to_string(), vars),
        ("editor.code_font".to_string(), mono),
        ("ui.ui_font".to_string(), all.clone()),
        ("editor.prose_font".to_string(), bundled_prose().into_iter().chain(all).collect()),
    ])
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn font_families_are_listed_once_sorted_without_hidden_ones() {
        let got = families(vec![" Fira Code".into(), "arial".into(), "Arial".into(), ".SF NS".into(), "".into(), "DejaVu Sans".into()]);
        assert_eq!(got, vec!["arial", "DejaVu Sans", "Fira Code"]);
    }

    /// Where there is no fontconfig (Windows, macOS) the system's folders are read instead: never an error, and the
    /// monospace list is part of the whole one.
    #[test]
    fn scanned_fonts_keep_monospace_ones_within_all() {
        let all = scanned_fonts(false);
        let mono = scanned_fonts(true);
        assert!(mono.iter().all(|f| all.contains(f)), "{mono:?}");
    }
}
