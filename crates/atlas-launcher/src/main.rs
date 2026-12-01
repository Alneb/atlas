//! `atlas` in the desktop packages (deb, rpm, macOS, Windows): the command line lives in `atlas-app`
//! (crates/atlas-app `started_as_cli`), so a package carries one copy of the core instead of two. This starts the
//! `atlas-app` beside it with `ATLAS_AS_CLI=1` and the same arguments, input, output and exit code.
//!
//! A launcher rather than a link: on Windows `atlas-app` is a windowed program, which a console neither waits for nor
//! gets an exit code from; this one is a console program that waits. On Unix it replaces itself with the app (exec).
//! The standalone `atlas` (crates/atlas, no GTK or WebKit) stays the server's and Docker's.
use std::path::PathBuf;
use std::process::{Command, ExitCode};

/// The variable `atlas-app` reads (and removes, so programs it starts do not inherit it).
const AS_CLI: &str = "ATLAS_AS_CLI";

fn app() -> Result<PathBuf, String> {
    let me = std::env::current_exe().map_err(|e| format!("where am I? {e}"))?;
    let app = me.with_file_name(format!("atlas-app{}", std::env::consts::EXE_SUFFIX));
    if app.is_file() {
        Ok(app)
    } else {
        Err(format!("{} is missing: this `atlas` runs the desktop app installed beside it", app.display()))
    }
}

fn main() -> ExitCode {
    let app = match app() {
        Ok(a) => a,
        Err(e) => {
            eprintln!("atlas: {e}");
            return ExitCode::from(127);
        }
    };
    let mut cmd = Command::new(&app);
    cmd.args(std::env::args_os().skip(1)).env(AS_CLI, "1");
    run(cmd, &app)
}

#[cfg(unix)]
fn run(mut cmd: Command, app: &std::path::Path) -> ExitCode {
    use std::os::unix::process::CommandExt;
    let e = cmd.arg0("atlas").exec(); // returns only on failure
    eprintln!("atlas: could not start {}: {e}", app.display());
    ExitCode::from(127)
}

#[cfg(windows)]
fn run(mut cmd: Command, app: &std::path::Path) -> ExitCode {
    let mut child = match cmd.spawn() {
        Ok(c) => c,
        Err(e) => {
            eprintln!("atlas: could not start {}: {e}", app.display());
            return ExitCode::from(127);
        }
    };
    kill_with_me(&child);
    match child.wait() {
        // Windows exit codes are 32 bits; ExitCode takes a byte: anything else is a plain failure
        Ok(s) => s.code().and_then(|c| u8::try_from(c).ok()).map(ExitCode::from).unwrap_or(ExitCode::FAILURE),
        Err(e) => {
            eprintln!("atlas: {e}");
            ExitCode::FAILURE
        }
    }
}

/// Puts the app in a job closed with this process: Ctrl+C reaches only programs attached to the console, which the
/// windowed app is not, so without it `atlas serve` would go on running after Ctrl+C. Best effort.
#[cfg(windows)]
fn kill_with_me(child: &std::process::Child) {
    use std::os::windows::io::AsRawHandle;
    use windows_sys::Win32::System::JobObjects::{
        AssignProcessToJobObject, CreateJobObjectW, JobObjectExtendedLimitInformation, SetInformationJobObject, JOBOBJECT_EXTENDED_LIMIT_INFORMATION,
        JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE,
    };
    // SAFETY: plain Win32 calls on a handle we own; the job handle is left open on purpose (closed when we exit)
    unsafe {
        let job = CreateJobObjectW(std::ptr::null(), std::ptr::null());
        if job.is_null() {
            return;
        }
        let mut info: JOBOBJECT_EXTENDED_LIMIT_INFORMATION = std::mem::zeroed();
        info.BasicLimitInformation.LimitFlags = JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE;
        let size = std::mem::size_of::<JOBOBJECT_EXTENDED_LIMIT_INFORMATION>() as u32;
        if SetInformationJobObject(job, JobObjectExtendedLimitInformation, std::ptr::addr_of!(info).cast(), size) != 0 {
            AssignProcessToJobObject(job, child.as_raw_handle() as _);
        }
    }
}
