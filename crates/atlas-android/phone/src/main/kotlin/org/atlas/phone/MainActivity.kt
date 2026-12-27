package org.atlas.phone

import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.safeDrawing
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.WindowInsetsSides
import androidx.compose.foundation.layout.only
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.key
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.produceState
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.saveable.rememberSaveableStateHolder
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalContext
import androidx.lifecycle.compose.LifecycleResumeEffect
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import org.atlas.capture.Door
import java.io.File
import java.security.MessageDigest
import java.time.LocalDate
import java.time.LocalTime

/** The vault through the app's door; the core is started by the first thing asked. */
private class DoorWire(private val door: Door, private val vault: String) : Wire {
    private val up by lazy { door.start(vault) }
    override fun get(path: String): ByteArray { up; return door.get(vault, path) }
    override fun send(method: String, path: String, json: String): String { up; return door.send(vault, method, path, json) }
}

/** Nothing was kept for this question: the vault's own answer is still to come. */
class NotKept : Exception("Not read yet.")

/** The last answers of the vault, kept on the phone: what the app shows at once while the core starts. */
class Kept(private val dir: File, private val wire: Wire) : Wire {
    init { dir.mkdirs() }
    private fun file(what: String) = File(dir, MessageDigest.getInstance("SHA-256").digest(what.toByteArray()).take(16).joinToString("") { "%02x".format(it) })
    private fun <T : Any> keep(what: String, got: T, bytes: ByteArray): T { runCatching { val f = file(what); val n = File(f.path + ".new"); n.writeBytes(bytes); n.renameTo(f) }; return got }
    override fun get(path: String) = wire.get(path).let { if (path.startsWith("/api/raw")) it else keep(path, it, it) }
    override fun send(method: String, path: String, json: String) = wire.send(method, path, json).let { if (path == "/api/view" || path.endsWith("/helper")) keep(path + json, it, it.toByteArray()) else it }

    /** The same questions answered from what is kept only; one never asked before throws `NotKept`. */
    val before = object : Wire {
        override fun get(path: String) = kept(path)
        override fun send(method: String, path: String, json: String) = String(kept(path + json))
        private fun kept(what: String) = runCatching { file(what).readBytes() }.getOrElse { throw NotKept() }
    }
}

/** What a place shows, kept by the back stack: `kind` and what it is of. */
private data class Place(val kind: Kind, val of: String = "", val at: Spot? = null)
private enum class Kind { TODAY, NOTES, SEARCH, CALENDAR, FOLDER, PROJECT, NOTE, VAULTS }
private data class Tab(val kind: Kind, val name: String, val icon: ImageVector)
private val TABS = listOf(Tab(Kind.TODAY, "Today", Icons.Today), Tab(Kind.NOTES, "Notes", Icons.Notes), Tab(Kind.SEARCH, "Search", Icons.Search), Tab(Kind.CALENDAR, "Calendar", Icons.Calendar))

/** A note asked for from outside this window: by another app (docs/guides/CONNECT.md), a notice, or one of the readers.
 *  The vault by its name here, its folder or its address. With `linkFrom`, `path` is a link found in that file. */
class Asked(val vault: String?, val path: String, val line: Int, val inEditor: Boolean = false, val linkFrom: String? = null)

class MainActivity : ComponentActivity() {
    private var asked by mutableStateOf<Asked?>(null)
    private var place by mutableStateOf<String?>(null)
    private fun ask(i: Intent) {
        Door(this).placeOf(i)?.let { place = it }
        val vault = i.getStringExtra("org.atlas.vault")
        i.getStringExtra("org.atlas.open")?.let { asked = Asked(vault, it, i.getIntExtra("org.atlas.line", 0), i.getBooleanExtra("org.atlas.web", false)) }
        i.getStringExtra("org.atlas.link")?.let { asked = Asked(vault, it, 0, linkFrom = i.getStringExtra("org.atlas.link-from").orEmpty()) }
    }
    override fun onNewIntent(intent: Intent) { super.onNewIntent(intent); ask(intent) }

    override fun onStop() { super.onStop(); Door(this).left() }

    override fun onCreate(state: Bundle?) {
        super.onCreate(state)
        enableEdgeToEdge()
        val door = Door(this)
        door.came()
        if (state == null) ask(intent)
        setContent { AtlasTheme { Surface(Modifier.fillMaxSize(), color = MaterialTheme.colorScheme.surface) { App(door, this, asked, place, { place = null }) { asked = null } } } }
    }
}

/** Shown from what was kept, then read afresh; `again` changes to read once more, keeping what is shown. */
@Composable
private fun <T> loaded(door: Door, kept: Kept, again: Any?, read: (Vault) -> T): Loaded<T> {
    val state by produceState(Loaded<T>(), again) {
        if (value.value == null) withContext(Dispatchers.IO) { runCatching { read(Vault(kept.before)) }.getOrNull() }?.let { value = Loaded(it) }
        value = withContext(Dispatchers.IO) { runCatching { read(Vault(kept)) } }.fold({ Loaded(it) }, { Loaded(value.value, said(it), door.signedOut(it)) })
    }
    return state
}

@Composable
private fun App(door: Door, from: ComponentActivity, asked: Asked?, place: String?, there: () -> Unit, taken: () -> Unit) {
    var vault by remember { mutableStateOf(door.current) }
    val chosen = vault
    fun use(v: String) { door.use(v); vault = v }
    // the vault it names first; one this phone does not have is said, never the same path in another vault
    val of = asked?.vault?.let { want -> door.all().firstOrNull { want == it.path || want == it.name || want == door.ownName(it.path) }?.path }
    LaunchedEffect(asked) {
        if (asked?.vault == null) return@LaunchedEffect
        if (of == null) { Toast.makeText(from, "This phone has no vault called ${asked.vault}", Toast.LENGTH_LONG).show(); taken() }
        else if (of != vault) use(of)
    }
    val here = asked?.takeIf { it.vault == null || of == chosen }
    if (chosen == null) Box(Modifier.windowInsetsPadding(WindowInsets.safeDrawing)) { Vaults(door, from, null, null, moved = { vault = door.current }, use = ::use) }
    else key(chosen) { Open(door, from, chosen, ::use, { vault = door.current }, here, taken, place, there) }
}

@Composable
private fun Vaults(door: Door, from: ComponentActivity, current: String?, back: (() -> Unit)?, sync: Sync? = null, syncNow: () -> Unit = {}, settings: (() -> Unit)? = null, moved: () -> Unit, use: (String) -> Unit) {
    // `moved`: the vault in use may be another one now, or none
    var changed by remember { mutableIntStateOf(0) }
    var waiting by remember { mutableIntStateOf(0) }
    val work = rememberCoroutineScope()
    LaunchedEffect(changed) { waiting = withContext(Dispatchers.IO) { door.waiting() } }
    var may by remember { mutableStateOf(door.mayReadFolders()) }
    var capture by remember { mutableStateOf(door.captures() to door.hearsPlayers()) }
    var reminds by remember { mutableStateOf(door.reminds()) }
    var notifies by remember { mutableStateOf(door.mayNotify()) }
    var found by remember { mutableStateOf<List<Pair<String, String>>?>(null) }
    LifecycleResumeEffect(Unit) {
        may = door.mayReadFolders()
        capture = door.captures() to door.hearsPlayers()
        notifies = door.mayNotify()
        if (may) door.find { all -> found = all.map { it.name to it.path } }
        changed++
        door.current?.let { if (back == null) use(it) } // signed in to a server in another window
        onPauseOrDispose { }
    }
    VaultsScreen(remember(changed) { door.all().map { it.name to it.path } }, found, current, may, use, { door.askForFolders(from) }, { door.askForServer(from, use) }, back, sync, syncNow, settings,
        if (current == null) null else CaptureSetup(capture.first, capture.second, { from.startActivity(Intent(android.provider.Settings.ACTION_ACCESSIBILITY_SETTINGS)) }, { door.askForPlayers(from) }, remember(changed, waiting) {
            CaptureMore(door.captureIcon(), door.captureNotice(), waiting, { door.captureIcon(it); changed++ }, { door.captureNotice(from, it); changed++ }, if (android.os.Build.VERSION.SDK_INT >= 33) ({ door.captureTile(from) }) else null) {
                work.launch {
                    val sent = withContext(Dispatchers.IO) { door.sendWaiting() }
                    Toast.makeText(from, if (sent > 0) "Sent $sent" else "Not sent: the server still does not answer", Toast.LENGTH_LONG).show(); changed++
                }
            }
        }),
        // a server's vault reminds from the server, never from here
        if (door.all().all { door.onServer(it.path) }) null else ReminderSetup(reminds, notifies, { reminds = it; door.remind(from, it) }, { door.notifySettings(from) }), { path -> door.details(from, path) { changed++; if (door.current != current) moved() } })
}

@Composable
private fun Open(door: Door, from: ComponentActivity, vault: String, use: (String) -> Unit, moved: () -> Unit, asked: Asked?, taken: () -> Unit, place: String?, there: () -> Unit) {
    val context = LocalContext.current
    val kept = remember { Kept(File(context.cacheDir, "answers/" + vault.hashCode().toUInt().toString(16)), DoorWire(door, vault)) }
    val live = remember { Vault(kept) }
    var tab by rememberSaveable { mutableStateOf(Kind.TODAY) }
    val stack = remember { mutableStateListOf<Place>() }
    val held = rememberSaveableStateHolder()
    val work = rememberCoroutineScope()
    var again by remember { mutableIntStateOf(0) }
    var today by remember { mutableStateOf(LocalDate.now()) }
    var files by remember { mutableStateOf<List<String>>(emptyList()) }
    var words by rememberSaveable { mutableStateOf("") }
    var day by remember { mutableStateOf(today) }

    // back from the editor or another app: what is shown read again (the editor may still be saving: once more after)
    LifecycleResumeEffect(Unit) {
        val now = LocalDate.now()
        if (now != today) { if (day == today) day = now; today = now }
        again++
        val later = work.launch { delay(1500); again++ }
        onPauseOrDispose { later.cancel() }
    }
    LaunchedEffect(again) { withContext(Dispatchers.IO) { runCatching { live.files() }.getOrNull() ?: runCatching { Vault(kept.before).files() }.getOrNull() }?.let { files = it } }

    fun say(what: String) = Toast.makeText(context, what, Toast.LENGTH_LONG).show()
    fun go(p: Place) { if (stack.lastOrNull() != p) stack.add(p) }
    fun edit(path: String) = context.startActivity(Intent(context, EditorActivity::class.java).putExtra(EditorActivity.VAULT, vault).putExtra(EditorActivity.PATH, path))
    fun goTo(path: String, at: Spot?) = when {
        path.endsWith(".md") || path.endsWith(".base") -> go(Place(Kind.NOTE, path, at))
        door.reads(path) -> door.read(from, path, (at as? Spot.Part)?.name.orEmpty())
        else -> edit(path)
    }
    fun open(path: String) = goTo(path, null)
    fun openAt(path: String, line: Int) = goTo(path, if (line > 0) Spot.Line(line) else null)
    fun follow(within: String, to: String, wiki: Boolean) {
        if (!wiki) { runCatching { context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(to))) }.onFailure { say("No app here opens $to") }; return }
        val path = if (to.startsWith("#")) within.ifEmpty { null } else resolve(to, files)
        if (path == null) say("No note is called “${shownName(to)}” yet") else goTo(path, spotOf(to))
    }
    LaunchedEffect(place) { if (place != null) { there(); stack.clear(); tab = if (place == "agenda") Kind.CALENDAR else Kind.TODAY } }
    // a link needs the vault's files to be found among: it waits for them
    LaunchedEffect(asked, files.isEmpty()) {
        if (asked == null || asked.linkFrom != null && files.isEmpty()) return@LaunchedEffect
        taken()
        if (asked.linkFrom != null) follow(asked.linkFrom, asked.path.removeSurrounding("[[", "]]").substringBefore('|'), true) else if (asked.inEditor) edit(asked.path) else openAt(asked.path, asked.line)
    }
    fun change(what: String, refused: () -> Unit = {}, act: () -> Unit) { work.launch { withContext(Dispatchers.IO) { runCatching(act) }.onFailure { refused(); say("$what: ${said(it)}") }; again++ } }
    val tick: (Task, () -> Unit) -> Unit = { t, refused -> change("Not ticked", refused) { live.tick(t) } }
    val retry = { again++; Unit }

    /** Renamed or gone: the places that show it follow, so that Back never leads to a file that is not there. */
    fun follows(old: String, new: String?) {
        fun of(p: String) = if (p == old) new else if (p.startsWith("$old/")) new?.plus(p.removePrefix(old)) else p
        val now = stack.mapNotNull { p -> if (p.kind == Kind.NOTE || p.kind == Kind.FOLDER) of(p.of)?.let { if (it == p.of) p else p.copy(of = it) } else p }
        stack.clear(); stack.addAll(now); again++
    }
    val fileActions = remember { FileActions({ p, folder -> door.rename(from, vault, p, folder) { follows(p, it) } }, { p -> val link = "[[${shownName(p)}]]"; door.copy(link); say("Copied $link") },
        { dir -> if (dir.isEmpty()) { stack.clear(); tab = Kind.NOTES } else go(Place(Kind.FOLDER, dir)) }, { p, folder -> door.trash(from, vault, p, folder) { follows(p, null) } }) }

    val signIn = remember { if (door.onServer(vault)) ({ door.signInAgain(from, vault) { again++ } }) else null }

    BackHandler(stack.isNotEmpty() || tab != Kind.TODAY) { if (stack.isNotEmpty()) stack.removeAt(stack.lastIndex) else tab = Kind.TODAY }
    val at = stack.lastOrNull() ?: Place(tab)
    Column(Modifier.fillMaxSize()) {
        Box(Modifier.weight(1f).windowInsetsPadding(WindowInsets.safeDrawing.only(WindowInsetsSides.Top + WindowInsetsSides.Horizontal))) {
            held.SaveableStateProvider("${stack.size} ${at.kind} ${at.of} ${at.at}") { key(at) { CompositionLocalProvider(LocalFiles provides fileActions, LocalSignIn provides signIn, LocalNote provides NoteActions({ to, wiki -> follow("", to, wiki) })) { when (at.kind) {
                Kind.TODAY -> TodayScreen(today, loaded(door, kept, again to today) { v ->
                    val events = runCatching { v.events(today, today) }
                    todayOf(today, LocalTime.now(), v.dated(), events.getOrDefault(emptyList()), v.recent(), events.exceptionOrNull()?.let(::calendarSays))
                }, door.name(vault), tick, ::open, { work.launch { withContext(Dispatchers.IO) { runCatching { live.log(today) } }.fold(::edit) { say("The log could not be opened: ${it.message}") } } }, { go(Place(Kind.VAULTS)) }, retry, ::openAt) { context.startActivity(Intent(context, CaptureActivity::class.java)) }
                Kind.NOTES -> NotesScreen(loaded(door, kept, again) { it.projects() }, loaded(door, kept, again) { it.folder("") }, { go(Place(Kind.PROJECT, it.key)) }, { go(Place(Kind.FOLDER, it)) }, ::open,
                    { context.startActivity(Intent(context, EditorActivity::class.java).putExtra(EditorActivity.VAULT, vault).putExtra(EditorActivity.COMMAND, "ui.new")) }, retry,
                    loaded(door, kept, again) { it.apps(door.screens) }.value.orEmpty(),
                    { a -> if (a.native != null) door.show(from, a.id, a.native) else context.startActivity(Intent(context, EditorActivity::class.java).putExtra(EditorActivity.VAULT, vault).putExtra(EditorActivity.PLUGIN, a.id)) })
                Kind.SEARCH -> SearchScreen(words, { words = it }, found(door, live, words, again), ::open, ::openAt)
                Kind.CALENDAR -> {
                    val first = day.minusDays((day.dayOfWeek.value - 1).toLong())
                    val got = loaded(door, kept, again to first) { v ->
                        val events = runCatching { v.events(first, first.plusDays(41)) }
                        Month(first, days(first, 42, today, events.getOrDefault(emptyList()), v.dated()), events.exceptionOrNull()?.let(::calendarSays))
                    }
                    CalendarScreen(day, today, Loaded(got.value?.takeIf { it.first == first }?.days, got.error, got.signedOut), got.value?.missing, { day = it }, tick, ::open, retry, ::openAt)
                }
                Kind.FOLDER -> FolderScreen(at.of, loaded(door, kept, again) { it.folder(at.of) }, { stack.removeAt(stack.lastIndex) }, { go(Place(Kind.FOLDER, it)) }, ::open, retry)
                Kind.PROJECT -> {
                    val p = loaded(door, kept, again) { it.projects() }.value?.firstOrNull { it.key == at.of }
                    if (p != null) ProjectScreen(p, { stack.removeAt(stack.lastIndex) }, { go(Place(Kind.FOLDER, it)) }, ::open) else Quiet("Reading…")
                }
                Kind.NOTE -> {
                    // a table on its own reads as a note that holds only it
                    val note = loaded(door, kept, again) { if (at.of.endsWith(".base")) readNote("![[${at.of}]]") else readNote(it.note(at.of)) }
                    // the editor takes seconds to load the first time: begun while the note is read, once a note stays open
                    LaunchedEffect(Unit) { delay(1500); EditorActivity.Page.of(context, vault) }
                    val mentions = loaded(door, kept, again) { it.mentions(at.of) }.value.orEmpty()
                    val actions = NoteActions({ to, wiki -> follow(at.of, to, wiki) }, { line, done, refused ->
                        // the line as it was read, whole: the core changes no other
                        val t = Task(note.value?.source?.getOrNull(line - 1)?.trim().orEmpty(), at.of, line, null)
                        change(if (done) "Not opened again" else "Not ticked", refused) { if (done) live.reopen(t) else live.tick(t) }
                    }, { edit(at.of) }, { t -> resolve(t, files)?.let(live::bytes) }, { webPicture(File(context.cacheDir, "covers"), it) }, files,
                        { t -> resolve(t, files)?.let { f -> runCatching { live.base(f, at.of) }.getOrElse { Vault(kept.before).base(f, at.of) } } })
                    NoteScreen(at.of, note, mentions, actions, { stack.removeAt(stack.lastIndex) }, ::open, retry,
                        loaded(door, kept, again) { it.asides(at.of) }.value.orEmpty(), { a, other -> change("Not settled") { live.settle(a, other) } }, at.at, ::openAt)
                }
                Kind.VAULTS -> Vaults(door, from, vault, { stack.removeAt(stack.lastIndex) },
                    // asked again while it is looked at: a round runs, or ends
                    produceState<Sync?>(null, again) { while (true) { withContext(Dispatchers.IO) { runCatching { live.sync() }.getOrNull() }?.let { value = it }; delay(3000) } }.value,
                    { change("Not synced") { live.syncNow(live.sync()) } },
                    { context.startActivity(Intent(context, EditorActivity::class.java).putExtra(EditorActivity.VAULT, vault).putExtra(EditorActivity.COMMAND, "ui.settings")) }, moved) { if (it == vault) stack.clear() else use(it) }
            } } } }
        }
        HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
        NowPlaying(door, from)
        NavigationBar(containerColor = MaterialTheme.colorScheme.surface) {
            for (t in TABS) NavigationBarItem(tab == t.kind, { stack.clear(); tab = t.kind }, { Icon(t.icon, null) }, label = { Text(t.name) })
        }
    }
}

/** The player's bar while something is open in it. Its own piece: the state comes every second, and only this is drawn again. */
@Composable
private fun NowPlaying(door: Door, from: ComponentActivity) {
    var playing by remember { mutableStateOf<Playing?>(null) }
    DisposableEffect(Unit) {
        val stop = door.watchPlayer { json -> from.runOnUiThread { playing = playingOf(json) } }
        onDispose { stop() }
    }
    playing?.let { p ->
        PlayerBar(p, { door.showPlaying(from, p.plugin) }, { door.player(if (p.on) "pause" else "resume") }, { door.player("close") })
        HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
    }
}

private data class Month(val first: LocalDate, val days: List<Day>, val missing: String?)

/** Why there are no events, in words: a vault without a calendar is not a fault. */
private fun calendarSays(e: Throwable): String? {
    if (e is NotKept) return null
    val why = e.message ?: e.toString()
    return if (why.contains("provides the role")) "No calendar in this vault: your dated tasks are shown." else "The calendar could not be read: ${said(e).take(160)}"
}

/** The hits of what is typed, a moment after the last letter. */
@Composable
private fun found(door: Door, v: Vault, words: String, again: Int): Loaded<Hits> {
    val state by produceState(Loaded<Hits>(), words, again) {
        if (words.isBlank()) { value = Loaded(); return@produceState }
        delay(180)
        value = withContext(Dispatchers.IO) { runCatching { v.search(words.trim()) } }.fold({ Loaded(it) }, { Loaded(value.value, said(it), door.signedOut(it)) })
    }
    return state
}
