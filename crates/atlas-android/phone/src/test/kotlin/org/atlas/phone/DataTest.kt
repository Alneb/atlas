package org.atlas.phone

import org.junit.Assert.assertEquals
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config
import java.io.File
import java.time.LocalDate
import java.time.LocalTime
import java.time.ZoneId

@RunWith(RobolectricTestRunner::class)
@Config(sdk = [35], application = android.app.Application::class)
class DataTest {
    /** A core that answers what it is told to. */
    private class Told(val answers: Map<String, String>) : Wire {
        val sent = mutableListOf<String>()
        override fun get(path: String) = (answers[path] ?: error("no answer for $path")).toByteArray()
        override fun send(method: String, path: String, json: String): String { sent.add("$method $path $json"); return answers[path] ?: error("no answer for $path") }
    }

    @Test fun `the core's rows become tasks, one per line of a note`() {
        val row = """{"path":"a.md","line":3,"title":"Call","date":"2026-11-16","done":false,"props":{"from":"task"}}"""
        val v = Vault(Told(mapOf("/api/view" to """{"rows":[$row,$row,{"path":"","title":"A talk","date":"2026-11-16","props":{"from":"event"}}]}""")))
        assertEquals(listOf(Task("Call", "a.md", 3, LocalDate.of(2026, 11, 16))), v.dated())
    }

    @Test fun `the sync says the core's own line and is asked of its vault`() {
        val core = Told(mapOf("/api/sync/state" to """{"path":"/n","bytes":"rounds","syncing":false,"level":"warning","words":"example.org does not answer"}""", "/api/sync/round" to ""))
        val s = Vault(core).sync()
        assertEquals(Sync("example.org does not answer", true, true, false, "/n"), s)
        Vault(core).syncNow(s)
        assertEquals(listOf("""POST /api/sync/round {"path":"\/n"}"""), core.sent)
    }

    @Test fun `a note's second version is listed and settled`() {
        val copy = "n/a.sync-conflict-20261116-101500-LAPTOP.md"
        val core = Told(mapOf("/api/sync/conflicts?path=n%2Fa.md" to """[{"path":"$copy","original":"n/a.md","device":"LAPTOP","made":"2026-11-16T10:15:00"}]""", "/api/sync/conflicts" to ""))
        val a = Vault(core).asides("n/a.md").single()
        assertEquals("LAPTOP" to LocalTime.of(10, 15), a.device to a.made.toLocalTime())
        Vault(core).settle(a, true)
        assertEquals(1, core.sent.size)
        assert("\"other\":true" in core.sent.single() && core.sent.single().startsWith("POST /api/sync/conflicts "))
    }

    @Test fun `events are told in the phone's own time, all-day ones first`() {
        val v = Vault(Told(mapOf("/api/plugins/@calendar/helper" to """{"events":[
            {"summary":"Seminar","start":"2026-11-16T10:00:00-05:00","end":"2026-11-16T11:00:00-05:00","all_day":false,"location":"Room 2","calendar_name":"Work"},
            {"summary":"Gone","start":"2026-11-16T10:00:00-05:00","end":"2026-11-16T11:00:00-05:00","status":"CANCELLED"},
            {"summary":"Holiday","start":"2026-11-16","end":"2026-11-17","all_day":true}]}""")), ZoneId.of("Europe/Madrid"))
        val e = v.events(LocalDate.of(2026, 11, 16), LocalDate.of(2026, 11, 16))
        assertEquals(listOf("Holiday", "Seminar"), e.map { it.title })
        assertEquals(LocalTime.of(16, 0), e[1].start.toLocalTime())
        assertEquals(true to false, on(e[0], LocalDate.of(2026, 11, 16)) to on(e[0], LocalDate.of(2026, 11, 17)))
    }

    @Test fun `an event says what it says as text, and opens only a note`() {
        fun one(more: String) = Vault(Told(mapOf("/api/plugins/@calendar/helper" to """{"events":[{"summary":"Talk","start":"2026-11-16","end":"2026-11-17","all_day":true,$more}]}"""))).events(LocalDate.of(2026, 11, 16), LocalDate.of(2026, 11, 16)).single()
        assertEquals("" to "Bring 2 < 3 copies", one(""""source":"abc@mail.example.org","description":"Bring 2 < 3 copies"""").let { it.note to it.about })
        assertEquals("notes/Talk.md" to "Join\nhere", one(""""source":"notes/Talk.md","description":"Join<br>here"""").let { it.note to it.about })
    }

    private val held = """{"events":[{"summary":"Seminar","start":"2026-11-16T10:00:00-05:00","end":"2026-11-16T11:00:00-05:00","all_day":false,"description":"<b>Hi</b>","recurring":true,"rrule":"FREQ=DAILY","calendar":"home/work","href":"https://c/1.ics","uid":"u1","rid":"20261116T150000Z","writable":true,"color":"#ff0000"}],"undo":7}"""
    private fun asked(core: Told, n: Int = core.sent.lastIndex) = org.json.JSONObject(core.sent[n].substringAfter("helper ")).let { it.getString("method") to it.getJSONObject("params") }

    @Test fun `an event changed says only what changed, and can be taken back`() {
        val core = Told(mapOf("/api/plugins/@calendar/helper" to held)); val v = Vault(core, ZoneId.of("America/Toronto"))
        val e = v.events(LocalDate.of(2026, 11, 16), LocalDate.of(2026, 11, 16)).single()
        val back = v.change(Planned.of(e).from(e.start.plusDays(1).withHour(15)), "following")
        val (method, p) = asked(core)
        assertEquals("update", method)
        assertEquals(setOf("calendar", "href", "uid", "scope", "rid", "from_start", "all_day", "start", "end", "tz"), p.keys().asSequence().toSet())
        assertEquals(listOf("2026-11-17T15:00", "2026-11-17T16:00", "following", "2026-11-16T10:00:00-05:00"), listOf("start", "end", "scope", "from_start").map(p::getString))
        back()
        assertEquals("undo" to 7, asked(core).let { it.first to it.second.getInt("id") })
        v.delete(e, "this")
        assertEquals("delete" to "20261116T150000Z", asked(core).let { it.first to it.second.getString("rid") })
    }

    @Test fun `an all-day event ends the day after its last`() {
        val core = Told(mapOf("/api/plugins/@calendar/helper" to """{"undo":1}"""))
        val day = LocalDate.of(2026, 11, 16)
        val d = Planned("Trip", day.atStartOfDay(), day.plusDays(3).atStartOfDay(), allDay = true)
        assertEquals(day.plusDays(2), d.last)
        Vault(core, ZoneId.of("America/Toronto")).create(d)
        assertEquals(listOf("2026-11-16", "2026-11-19"), asked(core).second.let { listOf(it.getString("start"), it.getString("end")) })
        assertEquals("It ends before it starts.", d.copy(end = d.start).wrong())
        assertEquals(LocalDate.of(2026, 10, 26), monthStart(LocalDate.of(2026, 11, 16)))
    }

    @Test fun `a task goes to another day in its own line, or not at all`() {
        val text = "# A\n- [ ] Call **Ana** 📅 2026-11-16 ^t1\n- [ ] Call Ben ⏳ 2026-11-16\n- [x] Done 📅 2026-11-16\n"
        val t = Task("Call Ana", "a.md", 2, LocalDate.of(2026, 11, 16)); val to = LocalDate.of(2026, 11, 20)
        assertEquals(text.replace("Ana** 📅 2026-11-16", "Ana** 📅 2026-11-20"), moved(text, t, to))
        assertEquals(text.replace("⏳ 2026-11-16", "⏳ 2026-11-20"), moved(text, t.copy(title = "Call Ben", line = 3), to))
        for (no in listOf(t.copy(line = 3), t.copy(title = "Done", line = 4), t.copy(due = to), t.copy(line = 40))) assertEquals(null, moved(text, no, to))
        val core = Told(mapOf("/api/file?path=a.md" to org.json.JSONObject().put("text", text).put("mtime", 12345678901234L).toString(), "/api/file" to "{}"))
        Vault(core).moveTask(t, to)
        assert("\"base_mtime\":12345678901234" in core.sent.single())
    }

    @Test fun `repeats are said in words`() {
        val monday = LocalDate.of(2026, 11, 16)
        assertEquals("Every Monday", ruleWords("FREQ=WEEKLY;BYDAY=MO", monday))
        assertEquals("Every 3 days, 5 times", ruleWords("FREQ=DAILY;INTERVAL=3;COUNT=5", monday))
        assertEquals("Every week, until 2026-12-01", ruleWords("FREQ=WEEKLY;UNTIL=20261201T000000Z", monday))
    }

    @Test fun `projects gather their notes, runs and papers`() {
        val p = groupProjects(listOf(
            Props("p/Sub-bath diagrams.md", "Sub-bath diagrams", "project", "", "", ""),
            Props("n/a.md", "A", "note", "[[Sub-bath diagrams]]", "", "2026-11-01"),
            Props("r/1.md", "Run 1", "run", "Sub-bath diagrams", "done", "2026-11-03"),
            Props("r/2.md", "Run 2", "run", "Sub-bath diagrams", "running", "2026-11-02"),
            Props("refs/x.md", "Paper", "", "Other, [[p/Sub-bath diagrams|that]]", "", ""),
        ), listOf("projects/subbath-diagrams/main.py"))
        assertEquals(listOf("Sub-bath diagrams", "Other"), p.map { it.title })
        assertEquals(listOf("Run 2", "Run 1"), p[0].runs.map { it.title })
        assertEquals("projects/subbath-diagrams", p[0].folder)
        assertEquals(listOf("Paper"), p[0].papers.map { it.title })
    }

    @Test fun `what was answered is there before the core is`() {
        val dir = File.createTempFile("kept", "").let { it.delete(); it }
        Vault(Kept(dir, Told(mapOf("/api/recent" to """["a.md"]""")))).recent()
        assertEquals(listOf("a.md"), Vault(Kept(dir, Told(emptyMap())).before).recent())
        dir.deleteRecursively()
    }

    @Test fun `a base's rows, the first column as the title`() {
        val v = Vault(Told(mapOf("/api/base?path=b.base&this=n.md" to """{"views":[{"name":"All","count":2,"rows":[
            {"path":"a.md","group":"notes","cells":[{"t":"link","text":"A","path":"a.md"},{"t":"text","value":"2026-11-12"},{"t":"list","items":[{"t":"link","text":"X"},{"t":"link","text":"Y"}]},{"t":"num","value":90}]},
            {"path":"n/B.md","group":null,"cells":[]}]}]}""")))
        assertEquals(listOf(BaseView("All", listOf(BaseRow("a.md", "A", "2026-11-12 · X, Y · 90", "notes"), BaseRow("n/B.md", "B", "", "")), 2)), v.base("b.base", "n.md"))
    }

    @Test fun `what the player tells`() {
        assertEquals(null, playingOf("null"))
        assertEquals(Playing("A book", "Two", true, 0.25f, "books", ""), playingOf("""{"title":"A book","author":"Jane Doe","playing":true,"at":25,"duration":100,"chapter":1,"chapters":[{"title":"One"},{"title":"Two"}],"plugin":"books","error":""}"""))
        assertEquals(Playing("Opening…", "", false, 0f, "", ""), playingOf("{}"))
    }

    @Test fun `the plugins that open by themselves`() {
        val v = Vault(Told(mapOf("/api/plugins?platform=android" to """[{"id":"email","title":"Email","description":"mail: search; more","icon":"mail","view":"v.js","rail":true,"provides":["mail"]},{"id":"catalog","title":"Catalog","view":"v.js","rail":false,"provides":["libraries"]},
            {"id":"manga","title":"Manga","view":"v.js","rail":false},{"id":"rnote","title":"Rnote","view":"v.js","rail":false},{"id":"finance","title":"Finance","view":"v.js","rail":true,"blocked":"off in this vault"}]""")))
        assertEquals(listOf(PluginPage("email", "Email", null, "Mail: search", "mail", mail = true), PluginPage("catalog", "Library", library = true), PluginPage("manga", "Manga", "manga:library")), v.apps(mapOf("manga" to "manga:library", "audiobookshelf" to "audiobookshelf:library"), false))
        val away = Vault(Told(mapOf("/api/plugins?platform=android" to """[{"id":"email","title":"Email","view":"v.js","rail":true,"provides":["mail"],"not_here":"no engine here","blocked":"no engine here"},{"id":"other","title":"Other","view":"v.js","rail":true,"not_here":"no","blocked":"no"}]""")))
        assertEquals(listOf("email"), away.apps(emptyMap(), true).map { it.id })
        assertEquals(emptyList<PluginPage>(), away.apps(emptyMap(), false))
    }

    @Test fun `a session is kept for the domain it opens`() {
        val whole = { u: String -> u.endsWith("example.org/") }
        assertEquals("example.org", domainOf("https://notes.example.org/", whole))
        assertEquals(null, domainOf("https://notes.example.org/") { false })
        assertEquals(null, domainOf("http://127.0.0.1:8080/") { true })
        assertEquals("; Domain=example.org", domainFor("__Secure-porter-site=x", "example.org"))
        assertEquals("", domainFor("__Host-porter=x", "example.org"))
        assertEquals("example.co.uk", domainOf("https://notes.example.co.uk/") { it == "https://example.co.uk/" })
    }

    @Test fun `a day is said short, with its year only when that is another`() {
        val now = LocalDate.of(2026, 11, 16)
        assertEquals(listOf("3 Nov", "3 Nov 2025", "soon", ""), listOf("2026-11-03", "2025-11-03", "soon", "").map { shortDate(it, now) })
    }

    @Test fun `what was searched for is bold, and near the beginning of a long line`() {
        fun bold(text: String, words: String) = marked(text, words).let { m -> m.spanStyles.map { m.text.substring(it.start, it.end) } }
        assertEquals(listOf("Wave", "wave"), bold("Wave after wave", " wave "))
        assertEquals(emptyList<String>(), bold("Wave after wave", ""))
        assertEquals("nothing here", marked("nothing here", "wave").text)
        val long = "word ".repeat(40) + "wave at the end"
        assert(marked(long, "wave").text.let { it.startsWith("…") && it.endsWith("wave at the end") && it.length < 60 })
    }
}
