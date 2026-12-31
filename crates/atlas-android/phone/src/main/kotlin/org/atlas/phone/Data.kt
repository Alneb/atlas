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
data class Event(val title: String, val start: LocalDateTime, val end: LocalDateTime, val allDay: Boolean, val place: String, val calendar: String, val note: String, val about: String = "",
    /** What the calendar needs to find it again: a change is asked of this object, this occurrence. */
    val at: EventAt? = null, val colour: String = "", val rule: String = "", val repeats: Boolean = false, val writable: Boolean = false, val answer: String = "")
data class EventAt(val calendar: String, val href: String, val uid: String, val rid: String, val start: String)
/** A calendar that can be written to. */
data class Calendar(val id: String, val name: String)
/** What the form holds: an event, or a task of a day (`task`). `last`: the last day of an all-day one. */
data class Planned(val title: String, val start: LocalDateTime, val end: LocalDateTime, val allDay: Boolean = false, val place: String = "", val about: String = "", val rule: String = "", val calendar: String = "", val task: Boolean = false, val old: Event? = null) {
    val last: LocalDate get() = if (allDay) end.toLocalDate().minusDays(1).coerceAtLeast(start.toLocalDate()) else end.toLocalDate()
    companion object {
        fun of(e: Event) = Planned(e.title, e.start, e.end, e.allDay, e.place, e.about, e.rule, e.at?.calendar.orEmpty(), old = e)
        /** On `day` at the next full hour, one hour long. */
        fun on(day: LocalDate, now: LocalTime, task: Boolean = false) = day.atTime(if (now.hour >= 23) 9 else now.hour + 1, 0).let { Planned("", it, it.plusHours(1), task = task) }
    }
}
/** The first moved, the length kept. */
fun Planned.from(at: LocalDateTime): Planned = copy(start = at, end = at.plus(java.time.Duration.between(start, end)))
/** An end before the start is the start's mistake to mend: never written. */
fun Planned.wrong(): String? = when {
    title.isBlank() -> "Give it a title."
    !task && !allDay && !end.isAfter(start) -> "It ends before it starts."
    !task && allDay && end.toLocalDate() <= start.toLocalDate() -> "It ends before it starts."
    else -> null
}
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
data class PluginPage(val id: String, val title: String, val native: String? = null, val about: String = "", val icon: String = "", val library: Boolean = false, val mail: Boolean = false)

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
        val r = calendar("range", JSONObject().put("from", from.toString()).put("to", to.toString()))
        return r.optJSONArray("events").objects().filter { it.text("status") != "CANCELLED" }.map {
            Event(it.text("summary").ifEmpty { "(no title)" }, at(it.text("start")), at(it.text("end")), it.optBoolean("all_day"), it.text("location"), it.text("calendar_name"), noteOf(it.text("source")), worded(it.text("description")),
                it.text("href").takeIf { h -> h.isNotEmpty() }?.let { h -> EventAt(it.text("calendar"), h, it.text("uid"), it.text("rid"), it.text("start")) },
                it.text("color"), it.text("rrule"), it.optBoolean("recurring"), it.optBoolean("writable") && it.text("href").isNotEmpty(), it.text("answer"))
        }.sortedWith(compareBy({ !it.allDay }, { it.start }, { it.title }))
    }

    private fun calendar(method: String, params: JSONObject): JSONObject =
        JSONObject(wire.send("POST", "/api/plugins/@calendar/helper", JSONObject().put("method", method).put("params", params.put("tz", zone.id)).put("timeout_secs", 60).toString()))

    /** The calendars an event can go to, the one new events go to first. */
    fun calendars(): List<Calendar> {
        val r = calendar("sources", JSONObject())
        val first = r.text("write")
        return r.optJSONArray("sources").objects().filter { it.optBoolean("writable") }.map { Calendar(it.text("id"), it.text("name").ifEmpty { it.text("id") }) }.sortedBy { it.id != first }
    }

    private fun JSONObject.times(d: Planned) = put("all_day", d.allDay).put("start", if (d.allDay) d.start.toLocalDate().toString() else wall(d.start)).put("end", if (d.allDay) d.end.toLocalDate().toString() else wall(d.end))
    private fun wall(t: LocalDateTime) = t.format(java.time.format.DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm"))
    private fun JSONObject.at(a: EventAt, scope: String) = put("calendar", a.calendar).put("href", a.href).put("uid", a.uid).put("scope", scope).apply { if (a.rid.isNotEmpty()) put("rid", a.rid) }

    /** What takes it back again. */
    private fun undo(r: JSONObject): () -> Unit { val id = r.optLong("undo"); return { calendar("undo", JSONObject().put("id", id)) } }

    fun create(d: Planned): () -> Unit {
        val p = JSONObject().put("summary", d.title.trim()).times(d)
        for ((k, v) in listOf("location" to d.place, "description" to d.about, "rrule" to d.rule, "calendar" to d.calendar)) if (v.isNotBlank()) p.put(k, v.trim())
        return undo(calendar("create", p))
    }

    /** Only what was changed is said: the rest of the event (a description in HTML, its guests) stays as it is.
     *  `scope`: `this`, `following` or `all` of a repeating one. */
    fun change(d: Planned, scope: String): () -> Unit {
        val e = d.old!!; val a = e.at ?: error("this event cannot be changed here"); val p = JSONObject().at(a, scope).put("from_start", a.start)
        if (d.title.trim() != e.title) p.put("summary", d.title.trim())
        if (d.start != e.start || d.end != e.end || d.allDay != e.allDay) p.times(d)
        if (d.place.trim() != e.place) p.put("location", d.place.trim())
        if (d.about.trim() != e.about) p.put("description", d.about.trim())
        if (d.rule != e.rule) p.put("rrule", d.rule)
        if (d.calendar.isNotEmpty() && d.calendar != a.calendar) p.put("move_to", d.calendar)
        return undo(calendar("update", p))
    }

    fun delete(e: Event, scope: String): () -> Unit = undo(calendar("delete", JSONObject().at(e.at ?: error("this event cannot be deleted here"), scope)))
    /** `ACCEPTED`, `TENTATIVE` or `DECLINED`: the organiser is told. */
    fun answer(e: Event, how: String) { calendar("respond", JSONObject().put("calendar", e.at!!.calendar).put("href", e.at.href).put("partstat", how)) }

    /** A task of a day, a line of today's log as every capture is. */
    fun addTask(title: String, day: LocalDate): () -> Unit {
        val r = JSONObject(wire.send("POST", "/api/capture", JSONObject().put("text", "[] ${title.trim().replace(Regex("\\s+"), " ")} 📅 $day").toString()))
        return { wire.send("POST", "/api/capture/undo", JSONObject().put("path", r.getString("path")).put("line", r.getInt("line")).put("source", r.opt("source")).toString()) }
    }

    /** The task's line with another day, written only over the note as it was read here. */
    fun moveTask(t: Task, to: LocalDate) {
        val o = JSONObject(text("/api/file?path=${q(t.path)}"))
        val now = moved(o.getString("text"), t, to) ?: error("this task's day is not in its line as a date: open its note")
        wire.send("PUT", "/api/file", JSONObject().put("path", t.path).put("text", now).put("base_mtime", o.get("mtime")).toString())
    }

    fun deleteTask(t: Task): () -> Unit {
        val r = JSONObject(wire.send("POST", "/api/task/delete", JSONObject().put("path", t.path).put("line", t.line).put("text", t.title).toString()))
        return { wire.send("POST", "/api/task/restore", JSONObject().put("path", t.path).put("line", r.getInt("line")).put("text", r.getString("text")).toString()) }
    }

    private fun at(s: String): LocalDateTime = when {
        s.length == 10 -> LocalDate.parse(s).atStartOfDay()
        else -> runCatching { OffsetDateTime.parse(s).atZoneSameInstant(zone).toLocalDateTime() }.getOrElse { LocalDateTime.parse(s.take(19)) }
    }

    /** The vault's plugins that run on a phone and open by themselves: in a screen of this app where it has one
     *  (`screens`: a plugin's id to that screen's address), else in the vault's page (the desktop's tiles, the Library).
     *  Mail has its screen here and its engine on a server (`server`: this vault has one), so it is there without running
     *  here. A plugin that only a server runs has its page when the vault is that server's own (`onServer`). */
    fun apps(screens: Map<String, String>, server: Boolean, onServer: Boolean = false): List<PluginPage> = JSONArray(text("/api/plugins?platform=android")).objects()
        .filter { it.text("error").isEmpty() && (it.text("blocked").isEmpty() || (onServer || server && provides(it, "mail")) && it.text("blocked") == it.text("not_here")) }
        .mapNotNull { p ->
            val id = p.getString("id")
            val library = provides(p, "libraries")
            val mail = provides(p, "mail")
            val page = p.text("view").isNotEmpty() && (library || p.optBoolean("rail"))
            if (page || id in screens) PluginPage(id, if (library) "Library" else p.text("title").ifEmpty { id }.substringBefore(" ("), screens[id], p.text("description").substringBefore(" (").substringBefore(";").trim().replaceFirstChar { it.uppercase() }, p.text("icon"), library, mail) else null
        }
        .sortedBy { it.title }

    private fun provides(p: JSONObject, role: String) = role in p.optJSONArray("provides").strings()

    /** Mail not read yet, or 0 where there is no mail. */
    fun unread(): Int = JSONObject(wire.send("POST", "/api/plugins/@mail/helper", JSONObject().put("method", "unread_count").put("params", JSONObject()).put("timeout_secs", 20).toString())).optInt("unread")

    fun projects(): List<Project> = groupProjects(
        view("type: list\nfrom: \"folder:\"\nfilters: {or: [project, 'type == \"Project\"', 'type == \"project\"']}\ncolumns: [project, type, status, study, started]\n").map { r ->
            val p = r.optJSONObject("props") ?: JSONObject()
            Props(r.text("path"), r.text("title"), p.text("type").lowercase(), p.text("project"), p.text("status"), p.text("started").ifEmpty { p.text("date") })
        },
        files(),
    )
}

/** `text` with the day of the open task on `t.line` changed. Null when that line is not the task, or does not hold the day
 *  as due or planned: nothing is guessed. */
fun moved(text: String, t: Task, to: LocalDate): String? {
    val lines = text.split("\n").toMutableList()
    val old = lines.getOrNull(t.line - 1) ?: return null
    val day = t.due ?: return null
    if (!Regex("""^\s*(?:>\s*)*(?:[-*+]|\d+[.)])\s+\[ ]\s""").containsMatchIn(old) || plainest(t.title) !in plainest(old)) return null
    val held = Regex("""((?:📅|⏳)\uFE0F?\s*|\b(?:due|scheduled)::\s*)$day""")
    if (!held.containsMatchIn(old)) return null
    lines[t.line - 1] = held.replace(old) { it.groupValues[1] + to }
    return lines.joinToString("\n")
}
private fun plainest(s: String) = s.filter { it.isLetterOrDigit() }.lowercase()

/** The repeats offered for an event that starts on `day`: the rule, and its words. */
fun repeats(day: LocalDate): List<Pair<String, String>> {
    val name = day.dayOfWeek.getDisplayName(java.time.format.TextStyle.FULL, java.util.Locale.ENGLISH)
    return listOf("" to "Does not repeat", "FREQ=DAILY" to "Every day", "FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR" to "Every weekday", "FREQ=WEEKLY;BYDAY=${name.take(2).uppercase()}" to "Every $name",
        "FREQ=WEEKLY;INTERVAL=2;BYDAY=${name.take(2).uppercase()}" to "Every second $name", "FREQ=MONTHLY" to "Every month on day ${day.dayOfMonth}", "FREQ=YEARLY" to "Every year")
}
/** A rule in words: one of ours, else what it says roughly. */
fun ruleWords(rule: String, day: LocalDate): String = repeats(day).firstOrNull { it.first == rule }?.second ?: rule.split(";").associate { it.substringBefore('=') to it.substringAfter('=', "") }.let { p ->
    val unit = mapOf("DAILY" to "day", "WEEKLY" to "week", "MONTHLY" to "month", "YEARLY" to "year")[p["FREQ"]] ?: return "Repeats"
    val n = p["INTERVAL"]?.toIntOrNull() ?: 1
    (if (n > 1) "Every $n ${unit}s" else "Every $unit") + (p["COUNT"]?.let { ", $it times" } ?: "") + (p["UNTIL"]?.takeIf { it.length >= 8 }?.let { ", until ${it.take(4)}-${it.substring(4, 6)}-${it.substring(6, 8)}" } ?: "")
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
