package org.atlas.capture

import android.content.Context
import android.content.Intent
import android.graphics.BitmapFactory
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import org.atlas.phone.CaptureHost
import org.atlas.phone.CaptureState
import org.atlas.phone.CaptureWork
import org.atlas.phone.Dictation
import org.atlas.phone.Draft
import org.atlas.phone.Logged
import org.atlas.phone.Names
import org.atlas.phone.Outcome
import org.atlas.phone.Picture
import org.atlas.phone.Thing
import org.atlas.phone.Vault
import org.atlas.phone.Wire
import org.atlas.phone.plain
import org.atlas.phone.thingOf
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.time.LocalDate

/** The new app's capture box joined to what the first app already does: the vaults, the sending and its outbox, the screen
 *  read, the shares. In this package because those classes are private to it. */
class Catching(context: Context) : CaptureWork {
    private val app = context.applicationContext
    private val door = Door(app)
    private val known = Vaults(app)
    private val prefs = app.getSharedPreferences("atlas", Context.MODE_PRIVATE)

    // a server that is a folder's copy is that folder's vault, not another one
    override val vaults: List<Pair<String, String>> = known.mirrors().let { copies -> known.list().filter { it !in copies }.map { it to known.title(it) } }

    /** The one last chosen over this app, else last chosen anywhere, else the one open in Atlas. */
    override fun vaultFor(app: String?): String? {
        val all = vaults.map { it.first }
        return listOf(prefs.getString("captureTo:" + app.orEmpty(), null), prefs.getString("captureTo:", null), known.current()).firstOrNull { it in all } ?: all.firstOrNull()
    }
    override fun remember(app: String?, vault: String) = prefs.edit().putString("captureTo:" + app.orEmpty(), vault).apply()
    override fun mayWrite(vault: String) = CaptureSend.mayWrite(app, known, vault)

    override fun draft(): Draft? {
        val o = runCatching { JSONObject(prefs.getString("captureDraft", null) ?: return null) }.getOrNull() ?: return null
        val about = if (o.has("link")) Thing(o.getString("link"), o.optString("title"), o.optString("from")) else null
        return Draft(o.optString("text"), about)
    }
    override fun keep(d: Draft?) {
        val o = d?.let { JSONObject().put("text", it.text).apply { it.about?.let { a -> put("link", a.markdown).put("title", a.title).put("from", a.from) } } }
        prefs.edit().putString("captureDraft", o?.toString()).apply()
    }

    private inner class Asking(private val vault: String) : Wire {
        private val up by lazy { door.start(vault) }
        override fun get(path: String): ByteArray { up; return door.get(vault, path) }
        override fun send(method: String, path: String, json: String): String { up; return door.send(vault, method, path, json) }
    }

    override fun names(vault: String): Names {
        val w = Asking(vault)
        val v = Vault(w)
        val notes = v.files().filter { it.endsWith(".md") }
        val tags = runCatching { JSONArray(String(w.get("/api/tags"))).let { a -> (0 until a.length()).map { a.getJSONObject(it).getString("tag") } } }.getOrDefault(emptyList())
        return Names(notes, tags, runCatching { v.recent().filter { it.endsWith(".md") } }.getOrDefault(emptyList()))
    }

    /** A folder with a copy on a server asks the server first: the captures go there first. */
    override fun today(vault: String): List<Logged> {
        val copy = if (door.onServer(vault)) null else known.mirror(vault)
        return if (copy == null) logged(vault) else runCatching { logged(copy) }.getOrElse { logged(vault) }
    }
    private fun logged(vault: String): List<Logged> {
        val a = JSONObject(String(Asking(vault).get("/api/captures"))).getJSONArray("items")
        val day = LocalDate.now().toString()
        return (0 until a.length()).map { a.getJSONObject(it) }.filter { it.optString("day") == day }
            .map { Logged(it.optString("time"), (if (it.optString("state") == "task") "☐ " else if (it.optString("state") == "done") "☑ " else "") + plain(it.optString("text")), it.getString("path"), it.optInt("line")) }
            .sortedBy { it.time }
    }
    override fun log(vault: String): String = Vault(Asking(vault)).log(LocalDate.now())

    override fun send(vault: String, text: String, files: List<File>): Outcome {
        val r = CaptureSend.send(app, known, vault, text, files.map { it.path }, emptyList())
        if (r.has("error")) error(r.optString("error"))
        val name = known.title(vault)
        if (r.has("queued")) return Outcome("", 0, "Kept on the device, sent to $name when it answers", null)
        val at = r.optString("at", vault)
        // only a line known as it was written is taken back: without it the core would put the whole note in the trash
        val source = r.optString("source").takeIf { r.has("source") && !r.isNull("source") && it.isNotEmpty() }
        val undo = source?.let { line -> { Asking(at).send("POST", "/api/capture/undo", JSONObject().put("path", r.getString("path")).put("line", r.getInt("line")).put("source", line).toString()); Unit } }
        return Outcome(r.optString("path"), r.optInt("line"), "Saved in $name, today", undo)
    }

    /** A box for what `i` brings: a share, or the screen the box was opened over. */
    fun box(i: Intent, host: CaptureHost): CaptureState {
        CaptureBox.warm()
        val s = CaptureState(this, host, i.getStringExtra("pkg"), scope, Dictation.here(app))
        draft()?.takeIf { it.text != CaptureState.inFlight }?.let(s::resume)
        take(i, s)
        scope.launch(Dispatchers.IO) { Outbox.send(app) } // kept while a server did not answer
        return s
    }

    /** What `i` brings, put in a box, an open one too. */
    fun take(i: Intent, s: CaptureState) {
        val linked = i.getStringExtra("link")?.let { thingOf(it) }
        if (linked != null) s.found(linked)
        val pkg = i.getStringExtra("pkg"); val name = i.getStringExtra("app").orEmpty()
        val want = CaptureIn.wanted(i)
        val seen = i.getStringExtra("seen")
        if (want != null || linked?.from == "YouTube") s.looking = scope.launch {
            val found = withContext(Dispatchers.IO) { runCatching { lookedUp(want, pkg, linked) }.getOrNull() }
            if (found != null) s.found(found) else if (linked == null && !seen.isNullOrBlank()) s.found(guess(seen, name))
        } else if (linked == null && !seen.isNullOrBlank()) s.found(guess(seen, name))
        i.getStringExtra("screen")?.let { path ->
            Screens.`when`(path) { f, ready -> if (f != null) scope.launch { s.screen = Picture(f, ready ?: withContext(Dispatchers.IO) { small(f) }) } }
        }
        val share = CaptureBox.Shared.of(i)
        if (share != null) scope.launch {
            val words = withContext(Dispatchers.IO) { runCatching { if (share.quote != null) Core.shareQuote(share.quote) else Core.shareText(share.subject, share.text) }.getOrNull() } ?: return@launch
            val one = thingOf(words)
            if (one != null && s.thing == null) s.put(one) else s.add(words)
        }
        val files = CaptureIn.files(i)
        if (files.isNotEmpty()) scope.launch {
            val taken = HashSet<String>()
            for (u in files) withContext(Dispatchers.IO) { CaptureIn.copy(app, u, taken)?.let { Picture(it, small(it)) } }?.let { s.files = s.files + it }
        }
    }

    /** The address of what an app showed without one, and where a video is; null when nothing is known. */
    private fun lookedUp(want: Onscreen.Found?, pkg: String?, now: Thing?): Thing? {
        val mine = Playing.of(Playing.all(app), pkg)
        if (want == null) return if (now != null && mine != null && mine.at > 0) thingOf(now.markdown, now.sure, mine.at) else null
        val got = CaptureIn.shown(want, mine?.takeIf { it.url != null })
        return got.found.markdown()?.let { thingOf(it, got.sure, mine?.at ?: 0) } ?: got.found.query?.let { guess(it, mine?.app.orEmpty()) }
    }
    /** A title only read off the screen: offered, not taken. */
    private fun guess(title: String, from: String) = Thing(if (from.isEmpty()) title else "$title ($from)", title, from, false)

    companion object {
        /** Lives as long as the app: a box that closes still finishes what it sends. */
        val scope = CoroutineScope(SupervisorJob() + Dispatchers.Main.immediate)

        /** A file's small picture, or null when it is none. */
        fun small(f: File): android.graphics.Bitmap? {
            val size = BitmapFactory.Options().apply { inJustDecodeBounds = true }
            BitmapFactory.decodeFile(f.path, size)
            var step = 1
            while (size.outHeight / (step * 2) >= 240) step *= 2
            return BitmapFactory.decodeFile(f.path, BitmapFactory.Options().apply { inSampleSize = step })
        }
    }
}
