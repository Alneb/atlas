//! What was done to mail while its server could not be reached. The index changes at once, as always; a row here says
//! where the server still has the message and which flags it has not been told. Where the message should go is the
//! index's own row. The rows of an account are sent before anything else is asked of its server (`send`), so a sync
//! never takes the server's old state for news.

use crate::account::Account;
use crate::imap::Imap;
use crate::index::{Index, Msg};
use crate::mail::Mail;
use crate::trouble::{Fail, Trouble};
use rusqlite::{params, OptionalExtension};
use std::collections::{BTreeMap, BTreeSet};

pub const TABLE: &str = "CREATE TABLE IF NOT EXISTS waiting (id INTEGER PRIMARY KEY REFERENCES messages(id) ON DELETE CASCADE,
    folder TEXT NOT NULL, uid INTEGER NOT NULL, uidvalidity INTEGER NOT NULL, flags TEXT NOT NULL);";

/// A message the server is behind on.
#[derive(Debug, Clone, PartialEq)]
pub struct Row {
    pub id: i64,
    /// where the server has it
    pub folder: String,
    pub uid: u32,
    pub uidvalidity: u32,
    /// where it should be: the index's folder
    pub to: String,
    /// flags to set (true) or clear
    pub flags: BTreeMap<String, bool>,
}

fn words(e: rusqlite::Error) -> String {
    format!("mail index: {e}")
}

impl Index {
    /// How many messages of an account wait for its server.
    pub fn waiting_count(&self, account: &str) -> usize {
        self.db().query_row("SELECT count(*) FROM waiting w JOIN messages m ON m.id=w.id WHERE m.account=?1", [account], |r| r.get::<_, i64>(0)).unwrap_or(0) as usize
    }

    pub fn waiting(&self, account: &str) -> Vec<Row> {
        let db = self.db();
        let Ok(mut st) = db.prepare("SELECT w.id, w.folder, w.uid, w.uidvalidity, m.folder, w.flags FROM waiting w JOIN messages m ON m.id=w.id WHERE m.account=?1 ORDER BY w.id") else { return vec![] };
        let rows = st.query_map([account], |r| {
            Ok(Row { id: r.get(0)?, folder: r.get(1)?, uid: r.get(2)?, uidvalidity: r.get(3)?, to: r.get(4)?, flags: serde_json::from_str(&r.get::<_, String>(5)?).unwrap_or_default() })
        });
        rows.map(|v| v.filter_map(Result::ok).collect()).unwrap_or_default()
    }

    /// Notes that the server has not been told of a change to `x` (as it was before the change). The place noted first
    /// stands: it is where the server has the message, however often it was moved here since.
    fn wait(&self, x: &Msg, flag: Option<(&str, bool)>) -> Result<(), String> {
        let validity = self.folder(&x.account, &x.folder).map_or(0, |f| f.uidvalidity);
        let db = self.db();
        let kept: Option<String> = db.query_row("SELECT flags FROM waiting WHERE id=?1", [x.id], |r| r.get(0)).optional().map_err(words)?;
        if kept.is_none() && x.uid == 0 {
            return Ok(()); // its place on the server is not known yet: the next sync reads it as the server has it
        }
        let mut flags: BTreeMap<String, bool> = kept.as_deref().and_then(|f| serde_json::from_str(f).ok()).unwrap_or_default();
        if let Some((f, on)) = flag {
            flags.insert(f.to_string(), on);
        }
        let flags = serde_json::to_string(&flags).unwrap_or_else(|_| "{}".into());
        db.execute(
            "INSERT INTO waiting (id, folder, uid, uidvalidity, flags) VALUES (?1,?2,?3,?4,?5) ON CONFLICT(id) DO UPDATE SET flags=excluded.flags",
            params![x.id, x.folder, x.uid, validity, flags],
        )
        .map(|_| ())
        .map_err(words)
    }

    fn told(&self, id: i64) -> Result<(), String> {
        self.db().execute("DELETE FROM waiting WHERE id=?1", [id]).map(|_| ()).map_err(words)
    }
}

/// A flag changed in the index and not on the server.
pub fn flagged(m: &Mail, msgs: &[Msg], flag: &str, on: bool) -> Result<(), String> {
    msgs.iter().try_for_each(|x| m.index.wait(x, Some((flag, on))))
}

/// Messages moved in the index only; one moved back to where the server has it waits for nothing more.
pub fn moved(m: &Mail, account: &str, msgs: &[Msg], to: &str) -> Result<(), String> {
    for x in msgs {
        m.index.wait(x, None)?;
    }
    let rows = m.index.waiting(account);
    for x in msgs {
        match rows.iter().find(|r| r.id == x.id) {
            Some(r) if r.folder == to => {
                m.index.moved(x.id, to, Some(r.uid))?;
                if r.flags.is_empty() {
                    m.index.told(x.id)?;
                }
            }
            _ => m.index.moved(x.id, to, None)?,
        }
        m.index.recount(account, &x.folder);
    }
    m.index.recount(account, to);
    Ok(())
}

/// Before anything is done to `ids`: their accounts' waiting changes sent, so the index knows where the server has each
/// message. Answers the accounts whose server cannot be reached; one with nothing waiting is not asked.
pub async fn settle(m: &Mail, ids: &[i64]) -> BTreeSet<String> {
    let accounts: BTreeSet<String> = ids.iter().filter_map(|id| m.index.msg(*id)).map(|x| x.account).collect();
    let mut away = BTreeSet::new();
    for name in accounts {
        if m.index.waiting_count(&name) == 0 {
            continue;
        }
        let Ok(acc) = m.account(Some(&name)) else { continue };
        let r = async {
            let mut c = m.conn(&acc).await?;
            match send(m, &mut c, &acc).await {
                Ok(()) => {
                    m.give_back(c);
                    Ok(())
                }
                Err(e) => {
                    m.rt.spawn(c.logout());
                    Err(e)
                }
            }
        }
        .await;
        if r.is_err_and(|e: Fail| e.trouble == Trouble::Connection) {
            away.insert(name);
        }
    }
    away
}

/// Tells an account's server what waited. What it refuses is put back in the index and said; a connection that dies
/// leaves the rest waiting. Sending a row twice does no harm: a flag is the same flag, and a uid that moved is gone.
pub async fn send(m: &Mail, c: &mut Imap, acc: &Account) -> Result<(), Fail> {
    if m.index.waiting_count(&acc.name) == 0 {
        return Ok(());
    }
    let _one = m.settling.lock().await;
    let mut by: BTreeMap<String, Vec<Row>> = BTreeMap::new();
    for r in m.index.waiting(&acc.name) {
        by.entry(r.folder.clone()).or_default().push(r);
    }
    for (folder, mut rows) in by {
        let validity = match c.select(&folder, true).await {
            Ok((v, ..)) => Some(v),
            Err(e) if crate::imap::connection_lost(&e) => return Err(e.into()),
            Err(_) => None,
        };
        // the folder is gone, or numbers its messages anew: what the server has is read afresh
        let lost: Vec<i64> = rows.iter().filter(|r| validity.is_none_or(|v| r.uidvalidity != 0 && r.uidvalidity != v)).map(|r| r.id).collect();
        m.index.remove_ids(&lost)?;
        rows.retain(|r| !lost.contains(&r.id));

        let mut flags: BTreeMap<(String, bool), Vec<Row>> = BTreeMap::new();
        for r in &rows {
            for (f, on) in &r.flags {
                flags.entry((f.clone(), *on)).or_default().push(r.clone());
            }
        }
        for ((flag, on), of) in flags {
            let uids: Vec<u32> = of.iter().map(|r| r.uid).collect();
            if let Err(e) = c.store(&uids, on, &[&flag]).await {
                if crate::imap::connection_lost(&e) {
                    return Err(e.into());
                }
                m.index.flag(&of.iter().map(|r| r.id).collect::<Vec<_>>(), &flag, !on)?;
                refused(m, &e);
            }
        }

        let mut moves: BTreeMap<String, Vec<Row>> = BTreeMap::new();
        for r in rows.iter().filter(|r| r.to != folder) {
            moves.entry(r.to.clone()).or_default().push(r.clone());
        }
        for (to, of) in moves {
            let uids: Vec<u32> = of.iter().map(|r| r.uid).collect();
            match c.move_to(&uids, &to).await {
                Ok(map) => {
                    for r in &of {
                        if let Some((_, new)) = map.iter().find(|(old, _)| *old == r.uid) {
                            m.index.moved(r.id, &to, Some(*new))?;
                        }
                    }
                }
                Err(e) if crate::imap::connection_lost(&e) => return Err(e.into()),
                Err(e) => {
                    for r in &of {
                        m.index.moved(r.id, &folder, Some(r.uid))?;
                    }
                    refused(m, &e);
                }
            }
            m.index.recount(&acc.name, &to);
        }
        for r in &rows {
            m.index.told(r.id)?;
        }
        m.index.recount(&acc.name, &folder);
    }
    m.event("changed", serde_json::json!({ "account": acc.name }));
    Ok(())
}

fn refused(m: &Mail, why: &str) {
    m.event("status", serde_json::json!({ "state": "error", "error": format!("the server refused a change made offline, so it was put back: {why}") }));
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::ops;
    use crate::sync::tests_support::harness;
    use serde_json::json;

    /// The harness's account pointed at `port`: a free one is a server that cannot be reached.
    fn at(m: &Mail, port: u16) {
        let mut p = m.params();
        p["settings"]["accounts"][0]["imap_port"] = json!(port);
        m.remember(&p);
    }
    fn nobody() -> u16 {
        std::net::TcpListener::bind("127.0.0.1:0").unwrap().local_addr().unwrap().port()
    }
    fn first(m: &Mail) -> i64 {
        let mut v: Vec<i64> = m.index.uids("fake", "INBOX").iter().map(|u| m.index.id_of("fake", "INBOX", *u).unwrap()).collect();
        v.sort();
        v[0]
    }

    #[test]
    fn what_is_done_offline_reaches_the_server_with_the_next_sync() {
        let (m, s, _e, _d) = harness(true);
        m.rt.block_on(crate::sync::account(&m, &m.account(None).unwrap(), None)).unwrap();
        let id = first(&m);
        at(&m, nobody());
        m.rt.block_on(ops::flag(&m, &[id], "\\Flagged", true)).unwrap();
        let moved = m.rt.block_on(ops::move_role(&m, &[id], "archive")).unwrap();
        assert_eq!((moved.len(), moved[0].from.as_str()), (1, "INBOX"), "Undo has what it needs");
        let x = m.index.msg(id).unwrap();
        assert_eq!((x.folder.as_str(), x.flagged), ("Archive", true));
        assert_eq!(m.index.waiting_count("fake"), 1);
        assert_eq!(s.store.lock().unwrap().folders["INBOX"].msgs.len(), 3, "the server knows nothing yet");
        // a sync that cannot reach the server changes nothing
        m.rt.block_on(crate::sync::account(&m, &m.account(None).unwrap(), None)).unwrap_err();
        assert_eq!(m.index.waiting_count("fake"), 1);

        at(&m, s.imap_port);
        m.rt.block_on(crate::sync::account(&m, &m.account(None).unwrap(), None)).unwrap();
        assert_eq!(m.index.waiting_count("fake"), 0);
        {
            let st = s.store.lock().unwrap();
            assert_eq!((st.folders["INBOX"].msgs.len(), st.folders["Archive"].msgs.len()), (2, 2));
            assert!(st.folders["Archive"].msgs.iter().any(|x| x.flags.contains("\\Flagged")));
        }
        let x = m.index.msg(id).unwrap();
        assert!(x.folder == "Archive" && x.flagged && x.uid > 0, "the same message, where the server has it");
    }

    #[test]
    fn undone_offline_nothing_is_sent() {
        let (m, s, _e, _d) = harness(true);
        m.rt.block_on(crate::sync::account(&m, &m.account(None).unwrap(), None)).unwrap();
        let id = first(&m);
        let was = m.index.msg(id).unwrap();
        at(&m, nobody());
        let moved = m.rt.block_on(ops::move_role(&m, &[id], "archive")).unwrap();
        m.rt.block_on(ops::undo_moves(&m, &moved)).unwrap();
        let x = m.index.msg(id).unwrap();
        assert_eq!((x.folder, x.uid), (was.folder, was.uid));
        assert_eq!(m.index.waiting_count("fake"), 0);
        assert_eq!(s.store.lock().unwrap().folders["INBOX"].msgs.len(), 3);
    }

    #[test]
    fn an_action_after_the_network_is_back_sends_what_waited_first() {
        let (m, s, _e, _d) = harness(true);
        m.rt.block_on(crate::sync::account(&m, &m.account(None).unwrap(), None)).unwrap();
        let id = first(&m);
        at(&m, nobody());
        m.rt.block_on(ops::move_role(&m, &[id], "archive")).unwrap();
        at(&m, s.imap_port);
        m.rt.block_on(ops::move_role(&m, &[id], "trash")).unwrap();
        let st = s.store.lock().unwrap();
        assert_eq!((st.folders["INBOX"].msgs.len(), st.folders["Archive"].msgs.len(), st.folders["Trash"].msgs.len()), (2, 1, 1));
        assert_eq!(m.index.waiting_count("fake"), 0);
    }

    #[test]
    fn deleting_for_good_needs_the_server() {
        let (m, _s, _e, _d) = harness(true);
        m.rt.block_on(crate::sync::account(&m, &m.account(None).unwrap(), None)).unwrap();
        let id = first(&m);
        at(&m, nobody());
        m.rt.block_on(ops::move_role(&m, &[id], "trash")).unwrap();
        m.rt.block_on(ops::delete_forever(&m, &[id])).unwrap_err();
        assert!(m.index.msg(id).is_some());
    }
}
