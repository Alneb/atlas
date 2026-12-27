package org.atlas.phone

import android.graphics.Bitmap
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.text.TextRange
import androidx.compose.ui.text.input.TextFieldValue
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import kotlinx.coroutines.withTimeoutOrNull
import java.io.File

/** What the capture box holds and does, apart from how it looks (CaptureBox.kt) and from the phone (CaptureWork). */

/** A picture that can go with a capture: the screen the box was opened over, a photo, a shared file. */
data class Picture(val file: File, val small: Bitmap?)
/** A line of today's log. */
data class Logged(val time: String, val text: String, val path: String, val line: Int)
/** What the box offers of a vault while nothing is written, and as a name is typed. */
data class Names(val notes: List<String> = emptyList(), val tags: List<String> = emptyList(), val recent: List<String> = emptyList())
/** Text not sent yet, with what it was about. */
data class Draft(val text: String, val about: Thing?)
/** What came of sending. `undo`: null when it cannot be taken back. `path` empty: it waits on the phone. */
data class Outcome(val path: String, val line: Int, val words: String, val undo: (() -> Unit)?)
/** The little bar left after the box: what happened and what can still be done. `stays`: until something else is said. */
data class Said(val words: String, val stays: Boolean = false, val undo: (() -> Unit)? = null, val see: Boolean = false, val goOn: Boolean = false)
/** Why it was not saved; `allow` when Android must be asked for the vault's folder. */
data class Trouble(val words: String, val allow: Boolean = false)

/** What the box needs of the phone and the vault. Those marked so wait for a file or the network: never on the main thread. */
interface CaptureWork {
    val vaults: List<Pair<String, String>>
    fun vaultFor(app: String?): String?
    fun remember(app: String?, vault: String)
    fun mayWrite(vault: String): Boolean
    fun draft(): Draft?
    fun keep(d: Draft?)
    /** Waits. */
    fun names(vault: String): Names
    /** Waits. */
    fun today(vault: String): List<Logged>
    /** Waits; throws with the reason in words. */
    fun send(vault: String, text: String, files: List<File>): Outcome
    /** Waits: today's log note, made when there is none. */
    fun log(vault: String): String
}

/** Where the box is shown: a window over the app, or a screen of its own. */
interface CaptureHost {
    /** The box in front again. */
    fun show(s: CaptureState)
    /** The box leaves (`s.open` is false already); what is said stays. */
    fun leave(s: CaptureState)
    fun openNote(vault: String, path: String, line: Int)
    /** What only a screen can do: a permission, the camera, a picture. The box may move there first. */
    fun ask(s: CaptureState, what: Ask)
    /** A recogniser of speech, or null when the phone has none. */
    fun ear(heard: (words: String, settled: Boolean) -> Unit, level: (Float) -> Unit, ended: (why: String?) -> Unit): Ear?
}
enum class Ask { FOLDERS, SPEECH, PHOTO, PICTURE, DRAWING, MARK }
interface Ear { fun listen(); fun stop() }

enum class Side { WRITE, TODAY, FIND }

class CaptureState(val work: CaptureWork, var host: CaptureHost, val app: String?, private val scope: CoroutineScope, val canHear: Boolean = false) {
    var open by mutableStateOf(true)
    var side by mutableStateOf(Side.WRITE)
    var text by mutableStateOf(TextFieldValue(""))
        private set
    var task by mutableStateOf(false)
        private set
    var thing by mutableStateOf<Thing?>(null)
    var withThing by mutableStateOf(false)
    var screen by mutableStateOf<Picture?>(null)
    var withScreen by mutableStateOf(false)
    var files by mutableStateOf<List<Picture>>(emptyList())
    var vault by mutableStateOf(work.vaultFor(app))
        private set
    var names by mutableStateOf(Names())
        private set
    var today by mutableStateOf<List<Logged>?>(null)
        private set
    var trouble by mutableStateOf<Trouble?>(null)
        private set
    var bar by mutableStateOf<Said?>(null)
    var adding by mutableStateOf(false)
    var hearing by mutableStateOf(false)
        private set
    var level by mutableFloatStateOf(0f)
        private set
    /** The page or video still being looked up: a save made meanwhile waits for it a moment, so the link is not missed. */
    var looking: Job? = null
    private var sending = false
    private var ear: Ear? = null

    init { readNames() }

    val vaultName get() = work.vaults.firstOrNull { it.first == vault }?.second ?: "Choose a vault"
    private val about get() = thing?.takeIf { withThing }
    private val attached get() = listOfNotNull(screen?.takeIf { withScreen }) + files
    val empty get() = text.text.isBlank() && about == null && attached.isEmpty()

    fun put(t: Thing?) { thing = t; withThing = t?.sure == true }
    /** What was written before was about its own page: that one stays, the one on screen now takes its place at its ✕. */
    fun resume(d: Draft) { add(d.text); if (d.about != null) { put(d.about); earlier = true } }
    /** What is on screen now. */
    fun found(t: Thing) { if (earlier) instead = t else put(t) }
    fun leaveOut() { if (earlier && instead != null) { put(instead); instead = null; earlier = false } else withThing = false }
    private var earlier = false
    private var instead: Thing? = null

    /** Something given from outside (a share, a kept draft) put under what is there, never over it. */
    fun add(words: String) {
        val now = text.text
        if (words.isBlank() || words.trim() in now) return
        write(if (now.isBlank()) words else now.trimEnd() + "\n" + words)
    }
    private fun write(t: String) { text = TextFieldValue(t, TextRange(t.length)) }

    fun typed(t: TextFieldValue) {
        if (t.text != text.text) { trouble = null; adding = false; if (hearing) hush() }
        text = t
        if (t.text.isBlank()) task = false
    }
    fun toggleTask() { task = !task }
    fun insert(s: String) {
        val at = text.selection.min; val t = text.text
        val gap = if (at > 0 && !t[at - 1].isWhitespace()) " " else ""
        text = TextFieldValue(t.substring(0, at) + gap + s + t.substring(text.selection.max), TextRange(at + gap.length + s.length))
    }
    fun name(n: Naming, chosen: String) {
        val s = if (n.note) "[[${shownName(chosen)}]] " else "#${chosen.removePrefix("#")} "
        text = TextFieldValue(text.text.replaceRange(n.from, n.to, s), TextRange(n.from + s.length))
    }

    /** The next vault, remembered for the app the box is over. */
    fun nextVault() {
        val all = work.vaults.map { it.first }
        if (all.isEmpty()) return
        val next = all[(all.indexOf(vault) + 1) % all.size]
        vault = next; work.remember(app, next); trouble = null; names = Names(); today = null
        readNames()
    }
    private fun readNames() {
        val v = vault ?: return
        scope.launch { withContext(Dispatchers.IO) { runCatching { work.names(v) }.getOrNull() }?.let { if (vault == v) names = it } }
    }

    fun seeToday() {
        hush(); side = Side.TODAY
        val v = vault ?: return
        scope.launch { withContext(Dispatchers.IO) { runCatching { work.today(v) } }.fold({ if (vault == v) today = it }, { trouble = Trouble(said(it)) }) }
    }
    /** What only the host could do went wrong. */
    fun refused(why: String) { trouble = Trouble(why) }
    fun find() { hush(); side = Side.FIND }
    fun back() { side = Side.WRITE }
    fun go(path: String, line: Int = 0) { val v = vault ?: return; close(false); host.openNote(v, path, line) }
    fun openLog() {
        val v = vault ?: return
        scope.launch { withContext(Dispatchers.IO) { runCatching { work.log(v) } }.fold({ go(it) }, { trouble = Trouble(said(it)) }) }
    }

    fun ask(what: Ask) { adding = false; host.ask(this, what) }

    /** Speech, put after what is written; the words can be corrected before saving. */
    fun hear() {
        if (hearing) { hush(); return }
        val before = text.text.trimEnd().let { if (it.isEmpty()) "" else "$it " }
        var settled = ""
        fun show(more: String) = write(before + listOf(settled, more).filter { it.isNotBlank() }.joinToString(" "))
        val e = host.ear({ words, sure -> if (hearing) { if (sure) { settled = listOf(settled, words).filter { it.isNotBlank() }.joinToString(" "); show("") } else show(words) } },
            { level = it }, { why -> hearing = false; level = 0f; if (why != null) trouble = Trouble(why) }) ?: return
        ear = e; hearing = true; trouble = null; e.listen()
    }
    fun hush() { ear?.stop(); ear = null; hearing = false; level = 0f }

    /** Away at once; what was written is kept for the next time. */
    fun close(say: Boolean = true) {
        if (!open) return
        hush(); keepDraft()
        open = false; side = Side.WRITE
        bar = if (say && text.text.isNotBlank()) Said("Kept for later", goOn = true) else null
        host.leave(this)
    }
    fun keepDraft() { if (!sending) work.keep(if (text.text.isBlank()) null else Draft(text.text, about)) }
    fun reopen(at: Side = Side.WRITE) { bar = null; open = true; host.show(this); if (at == Side.TODAY) seeToday() else side = at }

    fun save() {
        val to = vault ?: return
        if (sending || (empty && looking?.isActive != true)) return
        hush()
        if (!work.mayWrite(to)) { trouble = Trouble("Android does not let Atlas write in $vaultName yet.", allow = true); return }
        keepDraft(); sending = true; inFlight = text.text; trouble = null
        open = false; bar = Said("Saving…", stays = true); host.leave(this)
        scope.launch {
            looking?.let { withTimeoutOrNull(4000) { it.join() } }
            val words = composed(text.text, task, about)
            val with = attached.map { it.file }
            val got = withContext(Dispatchers.IO) { runCatching { work.send(to, words.ifEmpty { with.firstOrNull()?.nameWithoutExtension.orEmpty() }, with) } }
            sending = false; inFlight = null
            got.fold({ o ->
                work.keep(null); clear(); today = null
                bar = Said(o.words, undo = o.undo, see = o.path.isNotEmpty())
            }, { e ->
                bar = null; trouble = Trouble("Not saved: " + said(e)); open = true; host.show(this@CaptureState)
            })
        }
    }
    private fun clear() { write(""); task = false; thing = null; withThing = false; earlier = false; instead = null; screen = null; withScreen = false; files = emptyList() }

    fun undo() {
        val u = bar?.undo ?: return
        bar = Said("Taking it back…", stays = true)
        scope.launch { bar = Said(withContext(Dispatchers.IO) { runCatching(u) }.fold({ "Taken back" }, { "Not taken back: the line has changed since, or the vault does not answer" })) }
    }

    companion object {
        /** A text being sent now: a box opened meanwhile does not take it for a draft. */
        @Volatile var inFlight: String? = null
            private set
    }
}
