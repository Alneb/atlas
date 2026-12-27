package org.atlas.phone

import org.json.JSONArray
import org.json.JSONObject
import java.net.URLEncoder
import java.text.Normalizer
import java.time.LocalDate
import java.time.LocalDateTime
import java.time.LocalTime
import java.time.OffsetDateTime
import java.time.ZoneId

/** What the screens show, and how it is read from the core's answers. One vault, over any [Wire]: the app's (Door) or a
 *  test's. Every call here waits for the core: never on the main thread. */
interface Wire {
    fun get(path: String): ByteArray
    fun send(method: String, path: String, json: String): String
}

data class Task(val title: String, val path: String, val line: Int, val due: LocalDate?, val high: Boolean = false)
data class Event(val title: String, val start: LocalDateTime, val end: LocalDateTime, val allDay: Boolean, val place: String, val calendar: String, val note: String, val about: String = "")
data class Day(val date: LocalDate, val events: List<Event>, val tasks: List<Task>)
data class Entry(val name: String, val path: String, val folder: Boolean)
data class Item(val title: String, val path: String, val date: String, val status: String)
data class Project(val key: String, val title: String, val note: String?, val folder: String?, val notes: List<Item>, val runs: List<Item>, val papers: List<Item>, val newest: String)
data class Hit(val path: String, val line: Int, val text: String)
data class Hits(val files: List<String>, val lines: List<Hit>)
data class Today(val overdue: List<Task>, val today: List<Task>, val soon: List<Task>, val events: List<Event>, val recent: List<String>, val noCalendar: String?)
/** The vault's sync in the core's own line; `own`: Atlas carries the files, so it can be asked to do it now. */
data class Sync(val words: String, val trouble: Boolean, val own: Boolean, val busy: Boolean, val path: String)
/** Another version of a file, set aside by a sync because both changed the same lines. */
data class Aside(val path: String, val device: String, val made: LocalDateTime)
/** What the app's player has open (MediaService's state), and the plugin that plays it. */
data class Playing(val title: String, val under: String, val on: Boolean, val part: Float, val plugin: String, val wrong: String)

/** The player's state as it tells it, or null when nothing is open. */
fun playingOf(json: String): Playing? {
    val o = runCatching { JSONObject(json) }.getOrNull() ?: return null
    val at = o.optDouble("at", 0.0).takeIf { !it.isNaN() } ?: 0.0
    val whole = o.optDouble("duration", 0.0).takeIf { !it.isNaN() } ?: 0.0
    val chapter = o.optJSONArray("chapters")?.optJSONObject(o.optInt("chapter", -1))?.optString("title").orEmpty()
    return Playing(o.optString("title").ifEmpty { "Opening…" }, chapter.ifEmpty { o.optString("author") }, o.optBoolean("playing"),
        if (whole > 0) (at / whole).toFloat().coerceIn(0f, 1f) else 0f, o.optString("plugin"), o.optString("error"))
}

/** A plugin of the vault with a place of its own: a screen of this app (`native`, its address) or a page of the vault. */
data class PluginPage(val id: String, val title: String, val native: String? = null)

data class Mention(val path: String, val text: String, val line: Int = 0)

fun q(s: String): String = URLEncoder.encode(s, "UTF-8").replace("+", "%20")
private fun JSONObject.text(key: String) = if (isNull(key)) "" else optString(key)
private fun JSONArray?.objects(): List<JSONObject> = if (this == null) emptyList() else (0 until length()).mapNotNull { optJSONObject(it) }
private fun JSONArray?.strings(): List<String> = if (this == null) emptyList() else (0 until length()).map { getString(it) }

/** Why something failed, in words for the screen. */
fun said(e: Throwable): String = when (e) {
    is java.net.SocketTimeoutException -> "Atlas took too long to answer. Try again."
    is java.net.ConnectException, is java.net.UnknownHostException -> "The vault cannot be reached."
    else -> e.message ?: e.toString()
}

/** A view of a `.base`: its rows, each its first column as a title and the others under it. */
data class BaseView(val name: String, val rows: List<BaseRow>, val count: Int)
data class BaseRow(val path: String, val title: String, val detail: String, val group: String)

class Vault(private val wire: Wire, private val zone: ZoneId = ZoneId.systemDefault()) {
    private fun text(path: String) = String(wire.get(path))
    private fun view(src: String) = JSONObject(wire.send("POST", "/api/view", JSONObject().put("path", "").put("src", src).toString())).optJSONArray("rows").objects()

    fun files(): List<String> = JSONArray(text("/api/files")).strings()
    fun bytes(path: String): ByteArray = wire.get("/api/raw?path=${q(path)}")
    fun note(path: String): String = JSONObject(text("/api/file?path=${q(path)}")).getString("text")
    fun recent(): List<String> = JSONArray(text("/api/recent")).strings()

    fun folder(path: String): List<Entry> = JSONArray(text("/api/tree?path=${q(path)}")).objects()
        .filter { !it.optBoolean("ignored") && !it.text("name").startsWith(".") }
        .map { Entry(it.text("name"), it.text("path"), it.text("kind") == "dir") }
        .sortedWith(compareBy({ !it.folder }, { it.name.lowercase() }))

    fun search(words: String): Hits {
        val o = JSONObject(text("/api/search?q=${q(words)}"))
        return Hits(o.optJSONArray("files").strings(), o.optJSONArray("lines").objects().map { Hit(it.text("path"), it.optInt("line"), it.text("text").trim()) })
    }

    /** A `.base` file's views as the note `within` shows them. */
    fun base(path: String, within: String): List<BaseView> {
        val o = JSONObject(text("/api/base?path=${q(path)}&this=${q(within)}"))
        val views = o.optJSONArray("views").objects().map { v ->
            BaseView(v.text("name"), v.optJSONArray("rows").objects().map { r ->
                val cells = r.optJSONArray("cells").objects().map(::cell)
                val title = cells.firstOrNull { it.isNotEmpty() }.orEmpty()
                BaseRow(r.text("path"), title.ifEmpty { shownName(r.text("path")) }, cells.dropWhile { it.isEmpty() }.drop(1).filter { it.isNotEmpty() }.joinToString(" · "), r.text("group"))
            }, v.optInt("count"))
        }
        if (views.isEmpty() && o.text("error").isNotEmpty()) error(o.text("error"))
        return views
    }

    private fun cell(c: JSONObject): String = when (c.text("t")) {
        "link" -> c.text("text")
        "list" -> c.optJSONArray("items").objects().map(::cell).filter { it.isNotEmpty() }.joinToString(", ")
        "bool" -> if (c.optBoolean("value")) "✓" else ""
        "num" -> c.text("text").ifEmpty { c.optDouble("value").let { if (it.isNaN()) "" else if (it % 1.0 == 0.0) "%.0f".format(java.util.Locale.ROOT, it) else "%.4g".format(java.util.Locale.ROOT, it) } }
        else -> plain(c.text("value").ifEmpty { c.text("text") })
    }

    fun mentions(path: String): List<Mention> = JSONObject(text("/api/backlinks?path=${q(path)}")).optJSONArray("links").objects()
        .map { Mention(it.text("source"), it.text("context").trim(), it.optInt("line")) }.distinctBy { it.path to it.text }

    /** The tasks with a date, the undone ones; the calendars' own deadlines are among the events. */
    fun dated(): List<Task> = view("type: list\nfrom: deadlines\nscheduled: true\n")
        .filter { !it.optBoolean("done") && it.optJSONObject("props")?.text("from") != "event" && it.text("path").isNotEmpty() }
        .map { Task(it.text("title"), it.text("path"), it.optInt("line"), runCatching { LocalDate.parse(it.text("date")) }.getOrNull(), false) }
        .distinctBy { it.path to it.line } // due and planned on two days: one row, its first

    fun sync(): Sync = JSONObject(text("/api/sync/state")).let { Sync(it.text("words"), it.text("level") !in setOf("info", "success"), it.text("bytes") == "rounds", it.optBoolean("syncing"), it.text("path")) }
    fun asides(path: String): List<Aside> = JSONArray(text("/api/sync/conflicts?path=${q(path)}")).objects().map { Aside(it.getString("path"), it.text("device"), LocalDateTime.parse(it.getString("made"))) }
    /** `other`: that version becomes the file; the one not chosen goes to the vault's trash. */
    fun settle(a: Aside, other: Boolean) { wire.send("POST", "/api/sync/conflicts", JSONObject().put("copy", a.path).put("other", other).toString()) }
    fun syncNow(s: Sync) { wire.send("POST", "/api/sync/round", JSONObject().put("path", s.path).toString()) }

    /** `title` tells the core which task was meant: a note changed meanwhile is refused, never another line ticked. */
    fun tick(t: Task) { wire.send("POST", "/api/task/tick", JSONObject().put("path", t.path).put("line", t.line).put("text", t.title).toString()) }
    fun reopen(t: Task) { wire.send("POST", "/api/task/reopen", JSONObject().put("path", t.path).put("line", t.line).put("text", t.title).toString()) }

    /** The day's log note, made from the vault's template when it is not there yet: its path. */
    fun log(day: LocalDate): String = JSONObject(wire.send("POST", "/api/log/day", JSONObject().put("day", day.toString()).toString())).getString("path")

    fun events(from: LocalDate, to: LocalDate): List<Event> {
        val params = JSONObject().put("from", from.toString()).put("to", to.toString()).put("tz", zone.id)
        val r = JSONObject(wire.send("POST", "/api/plugins/@calendar/helper", JSONObject().put("method", "range").put("params", params).put("timeout_secs", 60).toString()))
        return r.optJSONArray("events").objects().filter { it.text("status") != "CANCELLED" }.map {
            Event(it.text("summary").ifEmpty { "(no title)" }, at(it.text("start")), at(it.text("end")), it.optBoolean("all_day"), it.text("location"), it.text("calendar_name"), noteOf(it.text("source")), worded(it.text("description")))
        }.sortedWith(compareBy({ !it.allDay }, { it.start }, { it.title }))
    }

    private fun at(s: String): LocalDateTime = when {
        s.length == 10 -> LocalDate.parse(s).atStartOfDay()
        else -> runCatching { OffsetDateTime.parse(s).atZoneSameInstant(zone).toLocalDateTime() }.getOrElse { LocalDateTime.parse(s.take(19)) }
    }

    /** The vault's plugins that run on a phone and open by themselves: in a screen of this app where it has one
     *  (`screens`: a plugin's id to that screen's address), else in the vault's page (the desktop's tiles, the Library). */
    fun apps(screens: Map<String, String>): List<PluginPage> = JSONArray(text("/api/plugins?platform=android")).objects()
        .filter { it.text("blocked").isEmpty() && it.text("error").isEmpty() }
        .mapNotNull { p ->
            val id = p.getString("id")
            val library = p.optJSONArray("provides").let { a -> a != null && (0 until a.length()).any { a.optString(it) == "libraries" } }
            val page = p.text("view").isNotEmpty() && (library || p.optBoolean("rail"))
            if (page || id in screens) PluginPage(id, if (library) "Library" else p.text("title").ifEmpty { id }.substringBefore(" ("), screens[id]) else null
        }
        .sortedBy { it.title }

    fun projects(): List<Project> = groupProjects(
        view("type: list\nfrom: \"folder:\"\nfilters: {or: [project, 'type == \"Project\"', 'type == \"project\"']}\ncolumns: [project, type, status, study, started]\n").map { r ->
            val p = r.optJSONObject("props") ?: JSONObject()
            Props(r.text("path"), r.text("title"), p.text("type").lowercase(), p.text("project"), p.text("status"), p.text("started").ifEmpty { p.text("date") })
        },
        files(),
    )
}

/** Where an event came from, when that is a note: it may be a mail's id, which opens nothing here. */
private fun noteOf(source: String) = if (source.endsWith(".md", true) && "@" !in source) source else ""

/** An event's description as text: some calendars write HTML. */
fun worded(s: String): String = (if (!Regex("""</?(p|br|a|b|i|div|span|ul|li|html)\b""", RegexOption.IGNORE_CASE).containsMatchIn(s)) s
    else android.text.Html.fromHtml(s, android.text.Html.FROM_HTML_MODE_COMPACT).toString()).replace("\r\n", "\n").replace(Regex("\n{3,}"), "\n\n").trim()

fun on(e: Event, day: LocalDate): Boolean {
    val from = day.atStartOfDay(); val to = from.plusDays(1)
    val end = if (e.end.isAfter(e.start)) e.end else e.start.plusMinutes(1)
    return e.start.isBefore(to) && end.isAfter(from)
}

/** Days with something on them, from `from` on, `today` always among them. */
fun days(from: LocalDate, count: Int, today: LocalDate, events: List<Event>, tasks: List<Task>): List<Day> =
    (0 until count).map { from.plusDays(it.toLong()) }.map { d -> Day(d, events.filter { on(it, d) }, tasks.filter { it.due == d }) }
        .filter { it.date == today || it.events.isNotEmpty() || it.tasks.isNotEmpty() }

fun todayOf(day: LocalDate, now: LocalTime, tasks: List<Task>, events: List<Event>, recent: List<String>, noCalendar: String?) = Today(
    overdue = tasks.filter { it.due != null && it.due < day }.sortedBy { it.due },
    today = tasks.filter { it.due == day },
    soon = tasks.filter { it.due != null && it.due > day && it.due <= day.plusDays(7) }.sortedBy { it.due },
    events = events.filter { on(it, day) && (it.allDay || it.end.isAfter(day.atTime(now)) || it.end.toLocalDate() != day) },
    recent = recent.filter { it.endsWith(".md") }.take(6),
    noCalendar = noCalendar,
)

data class Props(val path: String, val title: String, val type: String, val project: String, val status: String, val date: String)

private fun key(name: String) = Normalizer.normalize(name.lowercase(), Normalizer.Form.NFD).replace(Regex("""[^\p{L}\p{N}]"""), "")
private fun named(v: String) = v.trim().removePrefix("[[").removeSuffix("]]").substringBefore('|').trim().substringAfterLast('/').removeSuffix(".md")

/** The vault's projects as the desktop's side panel groups them (ui/src/lib/projects-group.ts): a note of type Project,
 *  or any name `project:` points at; the one worked on last first. */
fun groupProjects(rows: List<Props>, files: Collection<String>): List<Project> {
    class Making(val title: String) { var note: String? = null; var newest = ""; val notes = mutableListOf<Item>(); val runs = mutableListOf<Item>(); val papers = mutableListOf<Item>() }
    val found = LinkedHashMap<String, Making>()
    fun get(name: String) = found.getOrPut(key(name)) { Making(name) }
    for (r in rows) if (r.type == "project" && r.path.isNotEmpty()) get(r.title).note = r.path
    for (r in rows) {
        if (r.path.isEmpty() || r.project.isEmpty()) continue
        // one name may hold a comma; a list of links is several
        val names = if ("[[" !in r.project.drop(2) && found.containsKey(key(named(r.project)))) listOf(named(r.project)) else r.project.split(Regex(""",\s+""")).map(::named).filter { it.isNotEmpty() }
        for (n in names) {
            val p = get(n)
            if (p.note == r.path) continue
            if (r.date > p.newest) p.newest = r.date
            if (r.type == "study") continue
            (if (r.type == "run") p.runs else if (r.type == "literature" || r.path.startsWith("refs/")) p.papers else p.notes).add(Item(r.title, r.path, r.date.take(10), r.status))
        }
    }
    val folders = files.mapNotNull { Regex("""^projects/([^/]+)/""").find(it)?.groupValues?.get(1) }.toSet().associateBy(::key)
    fun going(i: Item) = i.status in setOf("ongoing", "running", "queued")
    fun sorted(l: List<Item>) = l.sortedWith(compareByDescending<Item> { going(it) }.thenByDescending { it.date })
    return found.map { (k, p) -> Project(k, p.title, p.note, folders[k]?.let { "projects/$it" }, sorted(p.notes), sorted(p.runs), sorted(p.papers), p.newest) }
        .sortedWith(compareByDescending<Project> { it.newest }.thenBy { it.title })
}
