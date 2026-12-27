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
        val v = Vault(Told(mapOf("/api/plugins?platform=android" to """[{"id":"email","title":"Email","view":"v.js","rail":true},{"id":"catalog","title":"Catalog","view":"v.js","rail":false,"provides":["libraries"]},
            {"id":"manga","title":"Manga","view":"v.js","rail":false},{"id":"rnote","title":"Rnote","view":"v.js","rail":false},{"id":"finance","title":"Finance","view":"v.js","rail":true,"blocked":"off in this vault"}]""")))
        assertEquals(listOf(PluginPage("email", "Email"), PluginPage("catalog", "Library"), PluginPage("manga", "Manga", "manga:library")), v.apps(mapOf("manga" to "manga:library", "audiobookshelf" to "audiobookshelf:library")))
    }

    @Test fun `a session is kept for the domain it opens`() {
        val whole = { u: String -> u.endsWith("example.org/") }
        assertEquals("example.org", domainOf("https://notes.example.org/", whole))
        assertEquals(null, domainOf("https://notes.example.org/") { false })
        assertEquals(null, domainOf("http://127.0.0.1:8080/") { true })
        assertEquals("example.co.uk", domainOf("https://notes.example.co.uk/") { it == "https://example.co.uk/" })
    }
}
