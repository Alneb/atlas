//! The login at an Authelia in front of a service or a server's vault, without its web page (docs/design/SERVICE-SIGNIN.md):
//! name and password, then a security key or a code, asked by Atlas's own dialog (ui GateLogin.svelte) and carried out
//! here by the shared library `authelia-login`. What it ends with is kept as the sign-in window's cookies are
//! (service_signin.rs), so plugins, server vaults and the mirror send it the same way. Another kind of gate is not known
//! here: `find` answers nothing and the window with its page is shown.
//!
//! Each login has an id of its own, given to the page that started it: two pages never mix, and a forgotten one ends by
//! itself. A password is passed on and never kept.
use crate::secrets::Store;
use crate::service_signin::{parse_set_cookie, Cookie};
use authelia_login::{Authelia, Cancel, Http, HttpTrouble, KeyNotice, KeyTrouble, Method, Next, Person, Pin, PinWanted, Reply, Request, Response, SecurityKeys, Trouble};
use serde::{Deserialize, Serialize};
use std::sync::{Arc, Mutex, MutexGuard, OnceLock, PoisonError};
use std::time::{Duration, Instant};

/// How long a login may wait for its next step.
const KEPT: Duration = Duration::from_secs(15 * 60);
const MOST: usize = 8;
/// No answer of Authelia's is near it.
const LONGEST: usize = 1 << 20;
/// Why a key failed that wants its PIN (`KeyTrouble::Failed`), for a program that cannot ask for one.
pub const PIN_WANTED: &str = "the key wants its PIN";

/// The login page in front of an address.
#[derive(Debug, Serialize)]
pub struct Found {
    pub id: String,
    /// Shown before a password is typed: the server decides where the login is.
    pub host: String,
}

#[derive(Deserialize)]
#[serde(tag = "step", rename_all = "snake_case")]
pub enum Step {
    Password { user: String, password: String, remember: bool },
    /// The password as the second proof.
    SecondPassword { password: String },
    Code { code: String },
    /// A security key on this machine: answers when it was touched.
    Key,
}

/// What a step left to do.
#[derive(Debug, Serialize, PartialEq)]
#[serde(tag = "kind", rename_all = "snake_case")]
pub enum After {
    /// Signed in, and kept.
    Open,
    More { key: bool, code: bool, password: bool, prefers_key: bool },
    Wrong { why: Wrong, seconds: Option<u64> },
}

/// Why a step did not work; the page has the words (ui/src/lib/gate-login.ts).
#[derive(Debug, Clone, Copy, Serialize, PartialEq, Eq)]
#[serde(rename_all = "snake_case")]
pub enum Wrong {
    Refused,
    TooMany,
    Unreachable,
    NeedsPage,
    Cancelled,
    /// Nobody touched a key in time.
    NoTouch,
    /// Not a key of this person.
    OtherKey,
    KeyWantsPin,
    KeyFailed,
    /// The login is not for the address asked for.
    Elsewhere,
    Unexpected,
    /// The login waited too long, or was replaced.
    Gone,
}

/// What the person at the key should do.
#[derive(Debug, Clone, Copy, Default, Serialize, PartialEq, Eq)]
#[serde(rename_all = "snake_case")]
pub enum AtKey {
    #[default]
    Looking,
    Touch,
}

type Keys = fn() -> Box<dyn SecurityKeys + Send>;
static KEYS: OnceLock<Keys> = OnceLock::new();

/// The program this core runs in can ask a security key (the desktop app; a server has nobody beside it).
pub fn set_keys(keys: Keys) {
    let _ = KEYS.set(keys);
}

struct Login {
    id: String,
    made: Instant,
    target: reqwest::Url,
    wire: Arc<Wire>,
    /// One step at a time.
    authelia: tokio::sync::Mutex<Authelia>,
    asking: Mutex<Option<Cancel>>,
    at_key: Mutex<AtKey>,
}

static LOGINS: Mutex<Vec<Arc<Login>>> = Mutex::new(Vec::new());

fn locked<T>(m: &Mutex<T>) -> MutexGuard<'_, T> {
    m.lock().unwrap_or_else(PoisonError::into_inner)
}

fn login(id: &str) -> Option<Arc<Login>> {
    let mut all = locked(&LOGINS);
    all.retain(|l| l.made.elapsed() < KEPT);
    all.iter().find(|l| l.id == id).cloned()
}

/// The Authelia in front of `address`; `None`: nothing is there, or another kind of gate.
pub async fn find(address: &str) -> crate::Result<Option<Found>> {
    let target = reqwest::Url::parse(address.trim()).ok().filter(|u| matches!(u.scheme(), "http" | "https") && u.host_str().is_some());
    let target = target.ok_or_else(|| crate::Error::BadRequest("a sign-in needs a web address".into()))?;
    let wire = Arc::new(Wire::new().map_err(|e| crate::Error::Other(e.into()))?);
    let found = Authelia::in_front_of(wire.clone(), target.as_str()).await.map_err(|e| crate::Error::Other(e.into()))?;
    let Some(authelia) = found else { return Ok(None) };
    let (id, host) = (crate::auth::random_hex(16), authelia.host().to_owned());
    let one = Login { id: id.clone(), made: Instant::now(), target, wire, authelia: tokio::sync::Mutex::new(authelia), asking: Mutex::default(), at_key: Mutex::default() };
    let mut all = locked(&LOGINS);
    all.retain(|l| l.made.elapsed() < KEPT);
    if all.len() >= MOST {
        all.remove(0);
    }
    all.push(Arc::new(one));
    Ok(Some(Found { id, host }))
}

/// One step of login `id`; signed in, its session is kept in `store` and the host it opens is the second answer.
pub async fn step(store: &Store, id: &str, step: Step) -> (After, Option<String>) {
    let Some(l) = login(id) else { return (After::Wrong { why: Wrong::Gone, seconds: None }, None) };
    match l.step(store, step).await {
        Ok(After::Open) => {
            locked(&LOGINS).retain(|x| x.id != l.id);
            (After::Open, l.target.host_str().map(str::to_ascii_lowercase))
        }
        Ok(after) => (after, None),
        Err((why, seconds)) => (After::Wrong { why, seconds }, None),
    }
}

/// What the key waits for, while `step` with a key has not answered.
pub fn at_key(id: &str) -> AtKey {
    login(id).map(|l| *locked(&l.at_key)).unwrap_or_default()
}

/// The person called login `id` off.
pub fn cancel(id: &str) {
    if let Some(l) = login(id) {
        l.call_off();
        locked(&LOGINS).retain(|x| x.id != id);
    }
}

type Stopped = (Wrong, Option<u64>);

impl Login {
    fn call_off(&self) {
        if let Some(c) = locked(&self.asking).take() {
            c.cancel();
        }
    }

    async fn step(self: &Arc<Self>, store: &Store, step: Step) -> Result<After, Stopped> {
        self.call_off(); // another way was chosen while the key was waited for
        let mut a = self.authelia.lock().await;
        let next = match step {
            Step::Password { user, password, remember } => a.password(user.trim(), &password, remember).await.map_err(wrong)?,
            Step::SecondPassword { password } => a.second_password(&password).await.map_err(wrong)?,
            Step::Code { code } => a.code(&code).await.map_err(wrong)?,
            Step::Key => {
                let keys = KEYS.get().ok_or((Wrong::KeyFailed, None))?;
                let options = a.key_options().await.map_err(wrong)?;
                let cancel = Cancel::new();
                *locked(&self.asking) = Some(cancel.clone());
                *locked(&self.at_key) = AtKey::Looking;
                let mut person = AtPage(self.clone());
                let called = cancel.clone();
                let asked = tokio::task::spawn_blocking(move || options.ask(&*keys(), &mut person, &cancel));
                // a key that blinks may not hear it is called off before its own time is over: it is left to that
                let called_off = async { while !called.is_cancelled() { tokio::time::sleep(Duration::from_millis(100)).await } };
                let asked = tokio::select! { a = asked => a, () = called_off => return Err((Wrong::Cancelled, None)) };
                let answer = asked.map_err(|_| (Wrong::KeyFailed, None))?.map_err(key_wrong)?;
                a.key(&answer).await.map_err(wrong)?
            }
        };
        if next == Next::Done {
            if a.cookie(self.target.as_str()).is_none() {
                return Err((Wrong::Elsewhere, None));
            }
            let (store, host, cookies) = (store.clone(), self.target.host_str().unwrap_or_default().to_ascii_lowercase(), self.wire.session());
            let kept = tokio::task::spawn_blocking(move || crate::service_signin::keep(&store, &host, cookies)).await;
            let failed = match kept {
                Ok(Ok(())) => None,
                Ok(Err(e)) => Some(e.to_string()),
                Err(e) => Some(e.to_string()),
            };
            if let Some(why) = failed {
                eprintln!("atlas: signed in at {}, but the session was not kept: {why}", a.host());
                return Err((Wrong::Unexpected, None));
            }
            return Ok(After::Open);
        }
        let ways = a.ways().await.map_err(wrong)?;
        Ok(After::More { key: ways.key && KEYS.get().is_some(), code: ways.code, password: ways.password, prefers_key: ways.prefers_key })
    }
}

fn wrong(e: Trouble) -> Stopped {
    let why = match &e {
        Trouble::Refused { .. } => Wrong::Refused,
        Trouble::TooMany { seconds } => return (Wrong::TooMany, *seconds),
        Trouble::Unreachable(_) => Wrong::Unreachable,
        Trouble::NeedsPage(_) => Wrong::NeedsPage,
        _ => Wrong::Unexpected,
    };
    if why != Wrong::Refused {
        eprintln!("atlas: the login did not go on: {e}");
    }
    (why, None)
}

fn key_wrong(e: KeyTrouble) -> Stopped {
    let why = match &e {
        KeyTrouble::Cancelled => Wrong::Cancelled,
        KeyTrouble::TimedOut => Wrong::NoTouch,
        KeyTrouble::NotKnown => Wrong::OtherKey,
        KeyTrouble::Failed(why) if why == PIN_WANTED => Wrong::KeyWantsPin,
        _ => Wrong::KeyFailed,
    };
    if why == Wrong::KeyFailed {
        eprintln!("atlas: no answer from the security key: {e}");
    }
    (why, None)
}

/// The person at the dialog, who reads `at_key` while the key is asked.
struct AtPage(Arc<Login>);

impl Person for AtPage {
    fn notice(&mut self, notice: KeyNotice) {
        *locked(&self.0.at_key) = if notice == KeyNotice::Looking { AtKey::Looking } else { AtKey::Touch };
    }
    fn pin(&mut self, _: PinWanted) -> Option<Pin> {
        None
    }
    fn account(&mut self, _: &[String]) -> Option<usize> {
        None // only a passkey in place of the password asks this
    }
}

/// The library's requests over the core's own TLS (tls_chain.rs), the cookies Authelia sets noted whole: they are kept with
/// their domain and their end, as a browser would.
struct Wire {
    client: reqwest::Client,
    set: Mutex<Vec<Cookie>>,
}

impl Wire {
    fn new() -> reqwest::Result<Self> {
        let client = reqwest::Client::builder()
            .use_preconfigured_tls(crate::tls_chain::config())
            .redirect(reqwest::redirect::Policy::none())
            .referer(false)
            .user_agent(concat!("Atlas/", env!("CARGO_PKG_VERSION")))
            .timeout(Duration::from_secs(15))
            .build()?;
        Ok(Self { client, set: Mutex::default() })
    }

    fn note(&self, line: &str, host: &str) {
        let Some(c) = parse_set_cookie(line, host) else { return };
        let mut set = locked(&self.set);
        set.retain(|x| x.name != c.name);
        let ended = c.expires.is_some_and(|e| e <= crate::service_signin::now());
        if !ended && !c.value.is_empty() {
            set.push(c);
        }
    }

    /// The session's cookies: not the token that only Authelia's own page sends back.
    fn session(&self) -> Vec<Cookie> {
        locked(&self.set).iter().filter(|c| !c.name.ends_with("_csrf")).cloned().collect()
    }

    async fn go(&self, request: Request) -> Result<Response, HttpTrouble> {
        let mut asked = match request.method {
            Method::Get => self.client.get(&request.url),
            Method::Post => self.client.post(&request.url),
        };
        for (name, value) in request.headers {
            // kept out of the HTTP library's own debug messages
            let mut value = reqwest::header::HeaderValue::from_str(&value).map_err(|_| HttpTrouble::new(format!("a bad {name}")))?;
            value.set_sensitive(true);
            asked = asked.header(name, value);
        }
        if let Some(body) = request.body {
            asked = asked.body(body);
        }
        let mut answer = asked.send().await?;
        let mut body = Vec::new();
        while request.read && body.len() < LONGEST {
            let Some(part) = answer.chunk().await? else { break };
            body.extend_from_slice(&part);
        }
        let text = |name: reqwest::header::HeaderName| answer.headers().get(name).map(|v: &reqwest::header::HeaderValue| String::from_utf8_lossy(v.as_bytes()).into_owned());
        let cookies: Vec<String> = answer.headers().get_all(reqwest::header::SET_COOKIE).iter().map(|v| String::from_utf8_lossy(v.as_bytes()).into_owned()).collect();
        // only Authelia's own answers are read; the look for it passes other hosts
        if request.read {
            let host = answer.url().host_str().unwrap_or_default().to_ascii_lowercase();
            cookies.iter().for_each(|line| self.note(line, &host));
        }
        Ok(Response {
            status: answer.status().as_u16(),
            location: text(reqwest::header::LOCATION),
            retry_after: text(reqwest::header::RETRY_AFTER).and_then(|v| v.trim().parse().ok()),
            cookies,
            body: String::from_utf8_lossy(&body).into_owned(),
        })
    }
}

impl Http for Wire {
    fn send(&self, request: Request) -> Reply<'_> {
        Box::pin(self.go(request))
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::io::{BufRead, BufReader, Read, Write};

    /// A service at `/` behind an Authelia at `/auth`, both on this machine: password `right`, then code `123456`.
    fn stand_in() -> String {
        let l = std::net::TcpListener::bind("127.0.0.1:0").unwrap();
        let at = format!("http://{}", l.local_addr().unwrap());
        let here = at.clone();
        std::thread::spawn(move || {
            let mut level = 0;
            for s in l.incoming() {
                let mut s = s.unwrap();
                let mut r = BufReader::new(s.try_clone().unwrap());
                let (mut first, mut long) = (String::new(), 0);
                r.read_line(&mut first).unwrap();
                loop {
                    let mut h = String::new();
                    r.read_line(&mut h).unwrap();
                    if h.trim().is_empty() { break }
                    if let Some(n) = h.to_ascii_lowercase().strip_prefix("content-length:") { long = n.trim().parse().unwrap(); }
                }
                let mut body = vec![0; long];
                r.read_exact(&mut body).unwrap();
                let body = String::from_utf8(body).unwrap();
                let ok = |d: &str| ("200 OK", String::new(), format!(r#"{{"status":"OK","data":{d}}}"#));
                let no = ("401 Unauthorized", String::new(), r#"{"status":"KO","message":"no"}"#.to_string());
                let (status, headers, body) = match first.split(' ').nth(1).unwrap() {
                    "/auth/api/state" => ok(&format!(r#"{{"authentication_level":{level}}}"#)),
                    "/auth/api/firstfactor" if body.contains("right") => {
                        level = 1;
                        let (s, _, b) = ok("null");
                        (s, "Set-Cookie: authelia_session=half; Path=/; HttpOnly\r\nSet-Cookie: authelia_csrf=t; Path=/\r\n".into(), b)
                    }
                    "/auth/api/secondfactor/totp" if body.contains("123456") => {
                        level = 2;
                        let (s, _, b) = ok(&format!(r#"{{"redirect":"{here}/"}}"#));
                        (s, "Set-Cookie: authelia_session=whole; Max-Age=3600; Path=/; HttpOnly\r\n".into(), b)
                    }
                    "/auth/api/user/info" => ok(r#"{"method":"totp","has_totp":true,"has_webauthn":true}"#),
                    "/auth/api/configuration" => ok(r#"{"available_methods":["totp","webauthn"]}"#),
                    p if p.starts_with("/auth/api/") => no,
                    _ => ("302 Found", format!("Location: {here}/auth/?rd={here}/\r\n"), String::new()),
                };
                write!(s, "HTTP/1.1 {status}\r\n{headers}Content-Length: {}\r\nConnection: close\r\n\r\n{body}", body.len()).unwrap();
            }
        });
        at
    }

    #[tokio::test]
    async fn a_password_and_a_code_open_the_way_and_the_session_is_kept() {
        let (sdir, vault) = (tempfile::tempdir().unwrap(), tempfile::tempdir().unwrap());
        let store = Store::in_dir(sdir.path(), vault.path());
        let at = stand_in();
        let found = find(&format!("{at}/")).await.unwrap().expect("the login in front of it");
        assert_eq!(found.host, "127.0.0.1");
        let password = |p: &str| Step::Password { user: "alice".into(), password: p.into(), remember: true };
        assert_eq!(step(&store, &found.id, password("bad")).await.0, After::Wrong { why: Wrong::Refused, seconds: None });
        // a core with nobody beside it offers no key
        assert_eq!(step(&store, &found.id, password("right")).await.0, After::More { key: false, code: true, password: false, prefers_key: false });
        assert!(crate::service_signin::list(&store).unwrap().is_empty(), "half a login is not kept");
        assert_eq!(step(&store, &found.id, Step::Code { code: "123 456".into() }).await, (After::Open, Some("127.0.0.1".into())));
        let url = reqwest::Url::parse(&at).unwrap();
        assert_eq!(crate::service_signin::cookie_header(&store, &url).unwrap().as_deref(), Some("authelia_session=whole"));
        assert!(crate::service_signin::list(&store).unwrap()[0].expires.is_some(), "with its end");
        assert_eq!(step(&store, &found.id, Step::Code { code: "123456".into() }).await.0, After::Wrong { why: Wrong::Gone, seconds: None });
    }

    #[tokio::test]
    async fn a_login_called_off_is_gone_and_only_a_web_address_is_looked_at() {
        let (sdir, vault) = (tempfile::tempdir().unwrap(), tempfile::tempdir().unwrap());
        let found = find(&stand_in()).await.unwrap().unwrap();
        cancel(&found.id);
        let store = Store::in_dir(sdir.path(), vault.path());
        assert_eq!(step(&store, &found.id, Step::Key).await.0, After::Wrong { why: Wrong::Gone, seconds: None });
        assert!(find("file:///etc/passwd").await.is_err());
    }
}
