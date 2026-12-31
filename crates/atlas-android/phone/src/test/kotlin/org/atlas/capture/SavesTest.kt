package org.atlas.capture

import org.json.JSONObject
import org.junit.After
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.RuntimeEnvironment
import org.robolectric.annotation.Config
import java.io.IOException
import java.net.ServerSocket
import java.net.Socket
import java.net.URLDecoder
import kotlin.concurrent.thread

/** Files read and saved on a server that goes away, comes back, and has other writers (VaultFiles, PendingWrites). */
@RunWith(RobolectricTestRunner::class)
@Config(sdk = [34])
class SavesTest {
    /** As much of Atlas's server as a save needs: files with a time, and its check of `base_mtime`. */
    private class Fake {
        val files = LinkedHashMap<String, Pair<String, Long>>()
        private var clock = 1_000_000L
        private val door = ServerSocket(0)
        @Volatile var down = false
        val at = "http://127.0.0.1:${door.localPort}"

        init { thread(isDaemon = true) { while (!door.isClosed) runCatching { door.accept().use(::answer) } } }

        @Synchronized fun put(path: String, text: String): Long { clock += 1000; files[path] = text to clock; return clock }
        fun text(path: String) = files[path]?.first
        fun close() = door.close()

        private fun answer(s: Socket) {
            val from = s.getInputStream().buffered()
            fun line(): String { val b = StringBuilder(); while (true) { val c = from.read(); if (c < 0 || c == 10) return b.toString().trim(); b.append(c.toChar()) } }
            val first = line().split(" ")
            var size = 0
            while (true) { val h = line(); if (h.isEmpty()) break; if (h.startsWith("content-length:", true)) size = h.substringAfter(':').trim().toInt() }
            val body = ByteArray(size).also { var n = 0; while (n < size) n += from.read(it, n, size - n) }
            if (down) return // the line is cut with no answer
            val q = first[1].substringAfter('?', "").split('&').filter { '=' in it }.associate { it.substringBefore('=') to URLDecoder.decode(it.substringAfter('='), "UTF-8") }
            fun say(code: Int, text: String, time: Long? = null) {
                val b = text.toByteArray()
                s.getOutputStream().run { write("HTTP/1.1 $code x\r\nContent-Length: ${b.size}\r\n${time?.let { "x-atlas-mtime: $it\r\n" }.orEmpty()}Connection: close\r\n\r\n".toByteArray()); write(b); flush() }
            }
            fun save(path: String, text: String, base: Long?) = if (base != null && files[path]?.second != base) say(409, "changed") else say(200, """{"mtime":${put(path, text)},"written":true}""")
            when {
                first[0] == "GET" && first[1].startsWith("/api/raw") -> files[q["path"]]?.let { (t, m) -> say(200, t, m) } ?: say(404, "no such file")
                first[0] == "PUT" && first[1].startsWith("/api/raw") -> save(q["path"]!!, String(body), q["base_mtime"]?.toLong())
                first[0] == "PUT" && first[1].startsWith("/api/file") -> JSONObject(String(body)).let { save(it.getString("path"), it.getString("text"), if (it.has("base_mtime")) it.getLong("base_mtime") else null) }
                else -> say(404, "")
            }
        }
    }

    private val app = RuntimeEnvironment.getApplication()
    private val server = Fake()
    private fun device() = VaultFiles.OnServer(app, server.at)
    private fun VaultFiles.text(path: String) = current(path)?.let { String(it) }
    private fun copies() = server.files.filterKeys { ".sync-conflict-" in it }
    private fun send() = PendingWrites.send(app, BooleanArray(1))

    @After fun close() = server.close()

    @Test fun `saves one after another leave one file`() {
        val v = device()
        server.put("a.excalidraw", "one")
        device().get("/api/raw?path=a.excalidraw") // says why, when the fake itself does not answer
        assertEquals("one", v.text("a.excalidraw"))
        for (t in listOf("two", "three", "four")) v.write("a.excalidraw", t.toByteArray())
        assertEquals(mapOf("a.excalidraw" to "four"), server.files.mapValues { it.value.first })
    }

    @Test fun `a save over a newer version keeps both, and so do the ones after it`() {
        val v = device()
        server.put("a.md", "one")
        v.text("a.md")
        server.put("a.md", "theirs")
        v.write("a.md", "ours".toByteArray())
        v.write("a.md", "ours, more".toByteArray())
        assertEquals("theirs", server.text("a.md"))
        assertEquals(listOf("ours, more"), copies().values.map { it.first })
        assertEquals("theirs", v.text("a.md"))
        v.write("a.md", "both".toByteArray())
        assertEquals("both", server.text("a.md"))
    }

    @Test fun `who can put it together anew is told instead`() {
        val v = device()
        server.put("a.md", "one")
        v.text("a.md")
        server.put("a.md", "theirs")
        assertFalse(v.writeOver("a.md", "ours".toByteArray()))
        assertEquals("theirs", v.text("a.md"))
        assertTrue(v.writeOver("a.md", "theirs and ours".toByteArray()))
        assertEquals("theirs and ours", server.text("a.md"))
        assertTrue(copies().isEmpty())
    }

    @Test fun `saved offline it goes in its place, or beside a newer one`() {
        val v = device()
        for (f in listOf("a.md", "b.md")) { server.put(f, "one"); v.text(f) }
        server.down = true
        for (f in listOf("a.md", "b.md")) v.write(f, "offline".toByteArray())
        assertEquals("offline", v.text("a.md"))
        server.put("b.md", "theirs")
        server.down = false
        assertEquals(2, send())
        assertEquals("offline", server.text("a.md"))
        assertEquals("theirs", server.text("b.md"))
        assertEquals(listOf("offline"), copies().values.map { it.first })
        assertEquals("nothing is sent twice", 0, send())
    }

    @Test fun `without a connection a file is its last copy, never an empty one`() {
        val v = device()
        server.put("a.excalidraw", "one")
        v.text("a.excalidraw")
        server.down = true
        assertEquals("one", v.text("a.excalidraw"))
        assertNull("never seen: new, as far as anyone can tell", v.text("new.excalidraw"))
        java.io.File(app.cacheDir, "server-files").deleteRecursively()
        assertTrue("seen, but not to be had now", runCatching { v.text("a.excalidraw") }.exceptionOrNull() is IOException)
    }

    @Test fun `one the server does not have is said to be none`() {
        assertNull(device().text("none.md"))
    }
}
