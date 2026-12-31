package org.atlas.phone

import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config

@RunWith(RobolectricTestRunner::class)
@Config(sdk = [35], application = android.app.Application::class)
class LibraryTest {
    private class Core(val answers: Map<String, String>) : Wire {
        val sent = mutableListOf<Pair<String, JSONObject>>()
        override fun get(path: String) = (answers[path.substringBefore('?')] ?: "[]").toByteArray()
        override fun send(method: String, path: String, json: String): String { val o = JSONObject(json); sent.add(path to o); return answers[if (path.endsWith("/helper")) o.getString("method") else path] ?: "{}" }
    }
    private val kinds = """{"kinds":[{"kind":{"name":"movie","label":"Film","rename":{"cover":"poster"},"properties":["year","director","genres","cover"],"library":{"in":"Films & Series","title":"Films","group":"status","shelves":["to-watch","watched"],"cover":"cover","key":["year","director"]}}}]}"""
    private fun col(k: String) = """{"id":"$k","key":"$k"}"""
    private val table = """{"views":[{"columns":[{"id":"file.name","key":null},{"id":"file.ctime","key":null},${listOf("type", "title", "poster", "genres", "rating", "status", "director", "year").joinToString(",", transform = ::col)}],"rows":[
        {"path":"films/Dune (2021).md","cells":[{"t":"link","text":"Dune (2021)"},{"t":"date","text":"2026-12-31 17:29"},{"t":"text","value":"movie"},{"t":"text","value":"Dune"},{"t":"link","text":"Dune.png","path":"files/Dune.png"},{"t":"list","items":[{"t":"link","text":"science fiction"}]},{"t":"num","value":8},{"t":"link","text":"watched","path":null},{"t":"link","text":"Denis Villeneuve"},{"t":"num","value":2021}]},
        {"path":"n/Log.md","cells":[{"t":"link","text":"Log"},{"t":"null"},{"t":"text","value":"daily"},{"t":"null"},{"t":"null"},{"t":"null"},{"t":"null"},{"t":"null"},{"t":"null"},{"t":"null"}]}]}]}"""

    @Test fun `the notes of a kind are its library, in the vault's own names`() {
        val core = Core(mapOf("kinds" to kinds, "/api/base/query" to table)); val lib = Library(core); val all = lib.all()
        val t = all.things.single()
        assertEquals(listOf("Films & Series"), all.libraries); assertEquals("files/Dune.png", t.cover); assertEquals("2021 · Denis Villeneuve", t.under)
        assertEquals(4.0, t.rating, 0.0); assertEquals(10, t.scale); assertEquals(Stage.DONE, t.stage)
        val s = all.sorts.getValue("movie")
        lib.rate(t, s, 5.0); assertEquals("10", core.sent.last().second.getString("text"))
        lib.rate(t, s, 0.0); assertEquals("", core.sent.last().second.getString("text"))
        lib.shelve(t, s, "to-watch"); assertEquals("status" to "[[to-watch]]", core.sent.last().second.let { it.getString("key") to it.getString("text") })
    }

    @Test fun `what waits comes with its reason, and what is found with every word`() {
        fun film(t: String, by: String, r: Double, st: Stage) = Held("$t.md", t, stage = st, library = "Films", rating = r, traits = listOf(Trait("maker", by)), words = "$t $by")
        val all = listOf(film("Stalker", "Tarkovsky", 5.0, Stage.DONE), film("Meh", "Other", 2.0, Stage.DONE), film("Zerkalo", "Tarkovsky", 0.0, Stage.WAITING), film("Again", "Other", 0.0, Stage.WAITING), film("Café", "Nobody", 0.0, Stage.BEGUN))
        val n = next(all); assertEquals(listOf("Zerkalo", "Again"), n.map { it.thing.title }); assertEquals("By Tarkovsky: you gave Stalker ★ 5", n[0].why); assertEquals("", n[1].why)
        assertEquals(listOf("Café"), begun(all).map { it.title }); assertEquals(listOf("Café"), pick(all, "Films", "", "cafe NOBODY", Order.TITLE).map { it.title })
    }

    @Test fun `a note's two voices, its facts and its pages elsewhere`() {
        val a = aboutOf("---\ntype: movie\ntitle: Dune\ndirector: \"[[Denis Villeneuve]]\"\nduration: 155 min\nimdb: tt1160419\nsource: https://letterboxd.com/film/dune/\nposter: https://x.org/p.jpg\n---\n![[p.png]]\nSand, and [[Arrakis|a planet]].\n\n## Review\n\nLoud.\n\n## Cast\n\nMany.\n", Sort("movie", "Films", emptyList(), "", "rating", setOf("director")))
        assertEquals("Loud.", a.review); assertTrue(a.about, a.about.startsWith("Sand, and a planet.")); assertTrue(a.about, "Many." in a.about && "Loud" !in a.about)
        assertEquals(listOf("Duration" to "155 min"), a.facts); assertEquals(mapOf("IMDb" to "https://www.imdb.com/title/tt1160419/", "Letterboxd" to "https://letterboxd.com/film/dune/"), a.links.toMap())
    }

    @Test fun `a title several things match is chosen from`() {
        val one = """{"label":"Dune (2021)","kind":"movie","ids":{"tmdb":"1"}}"""; val two = """{"label":"Dune (1984)","kind":"movie","ids":{"tmdb":"2"}}"""
        val core = Core(mapOf("preview" to """{"result":{"candidate":$one,"searched":true,"others":[$two]}}""", "add" to """{"result":{"path":"films/Dune (1984).md"}}""")); val lib = Library(core)
        val m = lib.matches("dune"); assertEquals(2, m.size); assertEquals("films/Dune (1984).md", lib.add("dune", m[1]))
        assertEquals("2", core.sent.last().second.getJSONObject("params").getJSONObject("ids").getString("tmdb"))
    }
}
