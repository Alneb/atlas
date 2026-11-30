//! An AppImage registers itself with the desktop: the menu entry and the icon a deb, an rpm or the Flatpak install
//! system-wide, written for this user (`~/.local/share/applications/atlas-appimage.desktop`, the icon under
//! `~/.local/share/icons/hicolor/scalable/apps/atlas.svg`), naming the AppImage file itself. Without it an AppImage
//! is in no menu, its autostart entry and its window show the generic icon, and a moved AppImage leaves a dead
//! launcher. Rewritten at each start only when something differs (the file moved, a new icon), so it stays current;
//! removing the AppImage's entry is deleting that one file. Nothing happens outside an AppImage.
use std::path::{Path, PathBuf};

/// The icon master (packaging/icon/atlas.svg), the same the packages install.
const ICON: &[u8] = include_bytes!("../../../packaging/icon/atlas.svg");

/// Writes the entry and the icon when running from an AppImage. Errors are said, never fatal.
pub fn integrate() {
    let Some(image) = std::env::var_os("APPIMAGE").map(PathBuf::from) else { return };
    let Some(data) = data_home() else { return };
    if let Err(e) = write(&data, &image) {
        eprintln!("atlas-app: the AppImage's menu entry was not written: {e}");
    }
}

fn data_home() -> Option<PathBuf> {
    std::env::var_os("XDG_DATA_HOME").map(PathBuf::from).filter(|p| p.is_absolute()).or_else(|| std::env::var_os("HOME").map(|h| PathBuf::from(h).join(".local/share")))
}

fn write(data: &Path, image: &Path) -> std::io::Result<()> {
    let icon = data.join("icons/hicolor/scalable/apps/atlas.svg");
    same_or_write(&icon, ICON)?;
    let entry = data.join("applications/atlas-appimage.desktop");
    if same_or_write(&entry, desktop_entry(image).as_bytes())? {
        eprintln!("atlas-app: the AppImage is in the menu: {}", entry.display());
    }
    Ok(())
}

/// Writes `bytes` to `file` unless it holds them already; true when it wrote.
fn same_or_write(file: &Path, bytes: &[u8]) -> std::io::Result<bool> {
    if std::fs::read(file).is_ok_and(|b| b == bytes) {
        return Ok(false);
    }
    std::fs::create_dir_all(file.parent().unwrap_or(Path::new(".")))?;
    std::fs::write(file, bytes)?;
    Ok(true)
}

/// The entry: the AppImage file quoted as the Desktop Entry spec wants, the window class every package uses (`atlas`,
/// main.rs `window_app_id`), so the running window takes this launcher's icon.
fn desktop_entry(image: &Path) -> String {
    let quoted = format!("\"{}\"", image.display().to_string().replace('\\', "\\\\").replace('"', "\\\"").replace('`', "\\`").replace('$', "\\$"));
    format!(
        "[Desktop Entry]\nType=Application\nName=Atlas\nComment=Notes, papers, mail, code and terminals over plain files\nExec={quoted} %F\nTryExec={}\nIcon=atlas\nTerminal=false\nCategories=Office;Development;Science;\nStartupWMClass=atlas\nX-AppImage-Integrate=false\n",
        image.display()
    )
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn the_entry_names_the_appimage_and_is_written_once() {
        let dir = std::env::temp_dir().join(format!("atlas-appimage-menu-{}", std::process::id()));
        let image = Path::new("/home/u/Apps/Atlas 0.5.0.AppImage");
        let e = desktop_entry(image);
        assert!(e.contains("Exec=\"/home/u/Apps/Atlas 0.5.0.AppImage\" %F") && e.contains("StartupWMClass=atlas") && e.contains("Icon=atlas"));
        write(&dir, image).unwrap();
        let file = dir.join("applications/atlas-appimage.desktop");
        assert_eq!(std::fs::read_to_string(&file).unwrap(), e);
        assert!(dir.join("icons/hicolor/scalable/apps/atlas.svg").is_file());
        assert!(!same_or_write(&file, e.as_bytes()).unwrap(), "unchanged: not written again");
        let _ = std::fs::remove_dir_all(dir);
    }
}
