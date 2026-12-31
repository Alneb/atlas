package org.atlas.phone

import org.json.JSONArray
import org.json.JSONObject
import java.time.DayOfWeek
import java.time.Instant
import java.time.LocalDate
import java.time.LocalDateTime
import java.time.OffsetDateTime
import java.time.ZoneId
import java.time.format.DateTimeFormatter
import java.time.temporal.TemporalAdjusters
import java.util.Locale

/** Mail as the vault's mail plugin tells it. The engine holds the accounts, sends and files; nothing of it is decided here.
 *  Every call waits for the core: never on the main thread. */
data class Person(val name: String, val addr: String) {
    val shown get() = name.ifEmpty { addr.substringBefore('@') }.ifEmpty { "(no sender)" }
    val whole get() = if (name.isEmpty()) addr else "$name <$addr>"
}
/** A conversation in a list. `id`: its newest message. */
data class MailRow(val thread: Long, val id: Long, val account: String, val subject: String, val from: List<Person>, val count: Int, val unread: Boolean, val starred: Boolean, val files: Boolean, val draft: Boolean, val date: Long, val snippet: String, val role: String)
data class MailList(val rows: List<MailRow>, val total: Int, val own: Set<String> = emptySet(), val trouble: String = "")
data class MailFile(val name: String, val mime: String, val size: Long, val part: Int = -1, val data: String? = null, val from: Long = -1)
data class Message(val id: Long, val from: Person?, val to: List<Person>, val cc: List<Person>, val date: Long, val seen: Boolean, val draft: Boolean, val html: String, val plain: String?, val remote: Int, val files: List<MailFile>, val wrong: String, val snippet: String, val invite: Invitation? = null)
data class Invitation(val title: String, val time: String, val place: String, val answer: String, val asks: Boolean)
data class Talk(val thread: Long, val subject: String, val messages: List<Message>)
/** An address mail can be written from: the account, and the alias in it ("" for its own). */
data class Identity(val account: String, val from: String, val shown: String)
/** What is being written. `rest`: what the engine needs back as it gave it (which message is answered, the draft it was). */
data class Letter(val account: String = "", val from: String = "", val to: String = "", val cc: String = "", val bcc: String = "", val subject: String = "", val body: String = "", val files: List<MailFile> = emptyList(), val replyTo: Long? = null, val forward: Long? = null, val draft: Long? = null, val quote: String = "") {
    val empty get() = to.isBlank() && cc.isBlank() && subject.isBlank() && body.isBlank() && files.isEmpty()
    fun wrong(): String? = when {
        to.isBlank() && cc.isBlank() && bcc.isBlank() -> "Say who it is for."
        listOf(to, cc, bcc).flatMap(::people).any { !it.addr.matches(Regex("[^\\s@]+@[^\\s@]+")) } -> "One of the addresses is not complete."
        else -> null
    }
}

/** What is being written, as text to keep it by while the app is away; a file chosen on the phone is too large for that. */
fun Letter.saved(): String = JSONObject().put("account", account).put("from", from).put("to", to).put("cc", cc).put("bcc", bcc).put("subject", subject).put("body", body.take(100_000)).put("replyTo", replyTo).put("forward", forward).put("draft", draft).put("quote", quote.take(5000))
    .put("files", JSONArray(files.filter { it.data == null }.map { JSONObject().put("name", it.name).put("mime", it.mime).put("size", it.size).put("part", it.part).put("from", it.from) })).toString()
fun savedLetter(s: String): Letter = JSONObject(s).let { o -> Letter(o.str("account"), o.str("from"), o.str("to"), o.str("cc"), o.str("bcc"), o.str("subject"), o.str("body"),
    o.optJSONArray("files").all().map { MailFile(it.str("name"), it.str("mime"), it.optLong("size"), it.optInt("part"), null, it.optLong("from")) }, o.num("replyTo"), o.num("forward"), o.num("draft"), o.str("quote")) }

/** The addresses of a field, `Ana <ana@example.org>, bo@example.org`; a comma inside quotes is part of a name. */
fun people(field: String): List<Person> {
    val parts = mutableListOf(StringBuilder()); var quoted = false
    for (c in field) { if (c == '"') quoted = !quoted; if ((c == ',' || c == ';') && !quoted) parts.add(StringBuilder()) else parts.last().append(c) }
    return parts.map { it.toString().trim() }.filter { it.isNotEmpty() }.map { p -> Regex("^(.*)<([^<>]*)>$").matchEntire(p)?.destructured?.let { (n, a) -> Person(n.trim().trim('"'), a.trim()) } ?: Person("", p) }
}

/** The places of the mail, by the engine's own names. */
enum class MailBox(val view: String, val query: String, val shown: String) {
    INBOX("inbox", "", "Inbox"), STARRED("starred", "", "Starred"), SNOOZED("snoozed", "", "Snoozed"), SENT("sent", "", "Sent"), DRAFTS("drafts", "", "Drafts"), ARCHIVE("", "in:archive", "Archive"), TRASH("", "in:trash", "Trash"),
}

class Mail(private val wire: Wire, private val zone: ZoneId = ZoneId.systemDefault()) {
    private fun ask(method: String, params: JSONObject = JSONObject(), seconds: Int = 60) =
        JSONObject(wire.send("POST", "/api/plugins/@mail/helper", JSONObject().put("method", method).put("params", params).put("timeout_secs", seconds).toString()).ifBlank { "{}" })

    fun list(box: MailBox, words: String, limit: Int): MailList {
        // `watch` answers what `accounts` does and keeps the servers listened to
        val who = ask("watch")
        val accounts = who.optJSONArray("accounts").all()
        val r = ask("list", JSONObject().put("view", if (words.isBlank()) box.view else "").put("query", if (words.isBlank()) box.query else words.trim()).put("limit", limit))
        val trouble = accounts.firstNotNullOfOrNull { a ->
            val s = a.optJSONObject("status")
            val why = a.str("error").ifEmpty { if (s?.str("state") == "error") s.str("error") else "" }
            if (why.isNotEmpty()) "${a.str("name")}: $why" else if (s?.str("state") == "offline") "${a.str("name")} cannot be reached: this is what was read before." else null
        }.orEmpty()
        return MailList(r.optJSONArray("rows").all().map { o ->
            MailRow(o.optLong("thread"), o.optLong("id"), o.str("account"), o.str("subject"), persons(o, "from"), o.optInt("count", 1), o.optInt("unread") > 0, o.optBoolean("flagged"), o.optBoolean("has_attachments"), o.optBoolean("draft"), o.optLong("date"), o.str("snippet"), o.str("folder_role"))
        }, r.optInt("total"), who.optJSONArray("own").let { a -> (0 until (a?.length() ?: 0)).map { a!!.getString(it).lowercase() }.toSet() }, if (accounts.isEmpty()) "No mail account yet: add one in Settings on the computer." else trouble)
    }

    /** Read from the servers now. */
    fun fetch() { ask("sync", seconds = 120) }

    /** The whole conversation; opening it reads it. */
    fun talk(id: Long): Talk {
        val r = ask("thread", JSONObject().put("id", id).put("read", true), 120)
        return Talk(r.optLong("thread"), r.str("subject"), r.optJSONArray("messages").all().map { o ->
            val b = o.optJSONObject("body") ?: JSONObject()
            val i = b.optJSONObject("invite")
            Message(o.optLong("id"), persons(o, "from").firstOrNull(), persons(o, "to"), persons(o, "cc"), o.optLong("date"), o.optBoolean("seen"), o.optBoolean("draft"), b.str("html"), if (b.optBoolean("plain") && b.str("text").isNotBlank()) b.str("text").trimEnd() else null,
                if (b.optBoolean("remote_allowed")) 0 else b.optInt("remote"), b.optJSONArray("attachments").all().map { MailFile(it.str("name"), it.str("mime"), it.optLong("size"), it.optInt("part"), from = o.optLong("id")) }, o.str("error"), o.str("snippet"),
                i?.let { Invitation(it.str("summary"), times(it.str("start"), it.str("end"), it.optBoolean("all_day")), it.str("location"), it.str("answer"), it.str("method").equals("REQUEST", true) && !it.optBoolean("mine")) })
        })
    }

    private fun times(a: String, b: String, allDay: Boolean): String {
        fun at(s: String) = runCatching { OffsetDateTime.parse(s).atZoneSameInstant(zone).toLocalDateTime() }.getOrNull()
        val day = DateTimeFormatter.ofPattern("EEE d MMM", Locale.ENGLISH); val hour = DateTimeFormatter.ofPattern("HH:mm")
        if (allDay) return runCatching { LocalDate.parse(a.take(10)).format(day) }.getOrDefault(a)
        val from = at(a) ?: return a.replace('T', ' '); val to = at(b)
        return "${from.format(day)}, ${from.format(hour)}" + if (to == null) "" else " – " + (if (to.toLocalDate() == from.toLocalDate()) "" else to.format(day) + ", ") + to.format(hour)
    }

    private fun of(id: Long) = JSONObject().put("ids", JSONArray().put(id))
    private fun back(r: JSONObject): () -> Unit { val moved = r.optJSONArray("moved") ?: JSONArray(); return { ask("undo", JSONObject().put("moved", moved)) } }
    /** Each returns what takes it back. */
    fun archive(id: Long) = back(ask("archive", of(id)))
    fun trash(id: Long) = back(ask("trash", of(id)))
    fun spam(id: Long) = back(ask("spam", of(id)))
    fun inbox(id: Long) = back(ask("move", of(id).put("role", "inbox")))
    fun snooze(id: Long, until: Long) = back(ask("snooze", of(id).put("until", until)))
    fun unsnooze(id: Long) { ask("unsnooze", of(id)) }
    fun read(id: Long, on: Boolean) { ask("mark", of(id).put("read", on)) }
    fun star(id: Long, on: Boolean) { ask("mark", of(id).put("starred", on)) }
    /** The conversation as a note of the vault: its path. */
    fun note(id: Long): String = ask("save_note", JSONObject().put("id", id), 120).getString("path")
    fun answer(id: Long, how: String) { ask("answer_invite", JSONObject().put("id", id).put("partstat", how), 120) }

    fun identities(): List<Identity> = ask("accounts").optJSONArray("accounts").all().filter { it.str("error").isEmpty() }.sortedBy { !it.optBoolean("main") }.flatMap { a ->
        val all = a.optJSONArray("identities")
        (0 until (all?.length() ?: 0)).map { i -> Identity(a.str("name"), if (i == 0) "" else all!!.getString(i), all!!.getString(i)) }
    }
    fun contacts(q: String): List<Person> = ask("contacts", JSONObject().put("q", q).put("limit", 6), 20).let { it.optJSONArray("contacts") }.all().map { Person(it.str("name"), it.str("addr")) }

    /** `mode`: `reply`, `all` or `forward`. */
    fun reply(id: Long, mode: String): Letter = letter(ask("compose_for", JSONObject().put("id", id).put("mode", mode)))
    fun draft(id: Long): Letter = letter(ask("open_draft", JSONObject().put("id", id)))
    private fun letter(o: JSONObject) = Letter(o.str("account"), o.str("from"), o.str("to"), o.str("cc"), o.str("bcc"), o.str("subject"), o.str("body"), o.optJSONArray("files").all().map { f ->
        val at = f.optJSONArray("from"); MailFile(f.str("name"), f.str("mime"), f.optLong("size"), at?.optInt(1) ?: -1, null, at?.optLong(0) ?: -1)
    }, o.num("reply_to"), o.num("forward"), o.num("draft"), o.optJSONObject("quote")?.let { "${it.str("from")}\n${it.str("text")}" }.orEmpty())

    private fun json(l: Letter) = JSONObject().put("account", l.account).put("from", l.from).put("to", l.to).put("cc", l.cc).put("bcc", l.bcc).put("subject", l.subject).put("body", l.body)
        .put("reply_to", l.replyTo ?: JSONObject.NULL).put("forward", l.forward ?: JSONObject.NULL).put("draft", l.draft ?: JSONObject.NULL)
        .put("files", JSONArray(l.files.map { f -> JSONObject().put("name", f.name).put("mime", f.mime).apply { if (f.data != null) put("data", f.data) else put("from", JSONArray().put(f.from).put(f.part)) } }))
    /** Who refused it, when some of its addresses did; empty when it went to all. */
    fun send(l: Letter): String = ask("send", json(l), 180).let { r -> r.optJSONArray("refused").let { a -> (0 until (a?.length() ?: 0)).joinToString(", ") { a!!.get(it).toString() } } }
    /** Kept on the mail server: its id there. */
    fun keep(l: Letter): Long? = ask("save_draft", json(l), 120).num("id")
    fun discard(id: Long) { ask("discard_draft", JSONObject().put("ids", JSONArray().put(id))) }

    fun file(f: MailFile): ByteArray = wire.get("/api/raw?path=${q(ask("attachment", JSONObject().put("id", f.from).put("part", f.part).put("name", f.name), 120).getString("path"))}")

    /** A list's short date: the hour today, the weekday this week, then the day. */
    fun short(at: Long, now: LocalDateTime): String {
        if (at <= 0) return ""
        val t = Instant.ofEpochSecond(at).atZone(zone).toLocalDateTime(); val days = now.toLocalDate().toEpochDay() - t.toLocalDate().toEpochDay()
        return t.format(DateTimeFormatter.ofPattern(if (days == 0L) "HH:mm" else if (days in 1..6) "EEE" else if (t.year == now.year) "d MMM" else "d MMM yyyy", Locale.ENGLISH))
    }
    fun long(at: Long): String = if (at <= 0) "" else Instant.ofEpochSecond(at).atZone(zone).format(DateTimeFormatter.ofPattern("EEE d MMM yyyy, HH:mm", Locale.ENGLISH))

    /** When a conversation can come back, as the desktop offers it. */
    fun laters(now: LocalDateTime): List<Pair<String, Long>> {
        fun at(d: LocalDate) = d.atTime(8, 0)
        val later = now.plusHours(3).withMinute(0).withSecond(0).withNano(0)
        val today = now.toLocalDate()
        return listOfNotNull(if (later.toLocalDate() == today) "Later today, ${later.format(DateTimeFormatter.ofPattern("HH:mm"))}" to later else null, "Tomorrow, 08:00" to at(today.plusDays(1)),
            "Saturday, 08:00" to at(today.with(TemporalAdjusters.next(DayOfWeek.SATURDAY))), "Monday, 08:00" to at(today.with(TemporalAdjusters.next(DayOfWeek.MONDAY)))).map { (w, t) -> w to t.atZone(zone).toEpochSecond() }
    }
}

private fun JSONObject.str(key: String) = if (isNull(key)) "" else optString(key)
private fun JSONObject.num(key: String): Long? = if (isNull(key)) null else optLong(key)
private fun JSONArray?.all(): List<JSONObject> = if (this == null) emptyList() else (0 until length()).mapNotNull { optJSONObject(it) }
private fun persons(o: JSONObject, key: String) = o.optJSONArray(key).all().map { Person(it.str("name"), it.str("addr")) }

/** Who a conversation is with, as a list says it: "Ana, Bo … me". */
fun senders(from: List<Person>, own: Set<String>): String = from.map { if (it.addr.lowercase() in own) "me" else it.shown }.distinct().let { n -> if (n.size <= 3) n.joinToString(", ") else "${n.first()} … ${n.takeLast(2).joinToString(", ")}" }

/** A mail in plain text and, apart, what it quotes at its end. */
fun quoted(text: String): Pair<String, String> {
    val lines = text.lines(); var i = lines.size
    while (i > 0 && (lines[i - 1].startsWith(">") || lines[i - 1].isBlank())) i--
    if (lines.drop(i).none { it.startsWith(">") }) return text to ""
    // "On Monday Ana wrote:" goes with it
    if (i > 0 && lines[i - 1].trimEnd().endsWith(":")) i--
    return if (lines.take(i).all { it.isBlank() }) text to "" else lines.take(i).joinToString("\n").trimEnd() to lines.drop(i).joinToString("\n").trim()
}

fun sizeOf(n: Long) = if (n < 1024) "$n B" else if (n < 1024 * 1024) "${n / 1024} KB" else "%.1f MB".format(Locale.ENGLISH, n / 1048576.0)

/** The page a message in HTML is shown as. Nothing in it runs; from outside it may load pictures, only when `pictures`. */
fun mailPage(html: String, pictures: Boolean, eink: Boolean): String = """<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:${if (pictures) " https: http:" else ""}"><style>
html{background:#fff}body{margin:0;color:#000;font:16px/1.5 sans-serif;overflow-wrap:anywhere}img,table{max-width:100%!important;height:auto}pre{white-space:pre-wrap}blockquote{margin:0 0 0 2px;padding-left:10px;border-left:2px solid ${if (eink) "#000" else "#b9bec6"}}a{color:${if (eink) "#000" else "#1f6b3b"}}${if (eink) "*{color:#000!important;background-color:transparent!important}" else ""}
${if (pictures) "" else "img:not([src^='data:']){display:none}"}
</style></head><body>$html</body></html>"""
