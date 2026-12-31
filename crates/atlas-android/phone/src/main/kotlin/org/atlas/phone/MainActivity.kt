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
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.widthIn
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
import androidx.compose.runtime.mutableStateMapOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.produceState
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.saveable.rememberSaveableStateHolder
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.Alignment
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
import java.time.LocalDateTime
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
    override fun send(method: String, path: String, json: String) = wire.send(method, path, json).let { if (path == "/api/view" || path == "/api/base/query" || path.endsWith("/helper") && ("\"range\"" in json || "\"method\":\"kinds\"" in json || "\"unread_count\"" in json || "\"method\":\"watch\"" in json || "\"method\":\"thread\"" in json || "\"method\":\"list\"" in json && "\"query\":\"in:" in json || "\"method\":\"list\"" in json && "\"query\":\"\"" in json || "\"sources\"" in json)) keep(path + json, it, it.toByteArray()) else it }

    /** The same questions answered from what is kept only; one never asked before throws `NotKept`. */
    val before = object : Wire {
        override fun get(path: String) = kept(path)
        override fun send(method: String, path: String, json: String) = String(kept(path + json))
        private fun kept(what: String) = runCatching { file(what).readBytes() }.getOrElse { throw NotKept() }
    }
}

/** What a place shows, kept by the back stack: `kind` and what it is of. */
private data class Place(val kind: Kind, val of: String = "", val at: Spot? = null)
private enum class Kind { TODAY, NOTES, SEARCH, CALENDAR, APPS, MAIL, TALK, LIBRARY, THING, FOLDER, PROJECT, NOTE, VAULTS }
private data class Tab(val kind: Kind, val name: String, val icon: ImageVector)
private val TABS = listOf(Tab(Kind.TODAY, "Today", Icons.Today), Tab(Kind.NOTES, "Notes", Icons.Notes), Tab(Kind.SEARCH, "Search", Icons.Search), Tab(Kind.CALENDAR, "Calendar", Icons.Calendar), Tab(Kind.APPS, "Apps", Icons.Grid))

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

    override fun onStop() { super.onStop(); Door(this).run { left(); gone() } }

    override fun onCreate(state: Bundle?) {
        super.onCreate(state)
        enableEdgeToEdge()
        val door = Door(this)
        door.bars(this)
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
    val work = rememberCoroutineScope()
    fun use(v: String) { door.use(v); vault = v }
    // the vault it names first; one this phone does not have is said, never the same path in another vault
    val of = asked?.vault?.let { want -> door.called(want) }
    LaunchedEffect(asked) {
        if (asked?.vault == null) return@LaunchedEffect
        if (of == null) { Toast.makeText(from, "This device has no vault called ${asked.vault}", Toast.LENGTH_LONG).show(); taken() }
        else if (of != vault) use(of)
    }
    val here = asked?.takeIf { it.vault == null || of == chosen }
    // the vault in use first: its core is started by the first thing asked of it
    LifecycleResumeEffect(Unit) {
        val all = work.launch { delay(4000); withContext(Dispatchers.IO) { runCatching { door.syncAll() } } }
        onPauseOrDispose { all.cancel() }
    }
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
        if (door.all().all { door.onServer(it.path) }) null else ReminderSetup(reminds, notifies, { reminds = it; door.remind(from, it) }, { door.notifySettings(from) }), { path -> door.details(from, path) { changed++; if (door.current != current) moved() } }, remember(changed) { door.folium() })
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
    var form by remember { mutableStateOf<Planned?>(null) }
    var wholeMonth by rememberSaveable { mutableStateOf(false) }
    var undo by remember { mutableStateOf<Pair<String, () -> Unit>?>(null) }
    LaunchedEffect(undo) { if (undo != null) { delay(12_000); undo = null } }
    /** Done, said, and for a while it can be taken back. */
    fun act(done: String, failed: String, what: () -> (() -> Unit)?) { work.launch { withContext(Dispatchers.IO) { runCatching(what) }.fold({ back -> if (back != null) undo = done to back else say(done) }) { say("$failed: ${said(it)}") }; again++ } }
    val acts = remember { CalendarActs({ form = Planned.on(it, LocalTime.now()) }, { form = Planned.of(it) },
        { e, scope -> act("Deleted “${e.title}”", "Not deleted") { live.delete(e, scope) } },
        { e, how -> act("Answered: the organiser is told", "Not answered") { live.answer(e, how); null } },
        { t, to -> act("Moved to ${dayName(to, LocalDate.now())}", "Not moved") { live.moveTask(t, to); { live.moveTask(t.copy(due = to), t.due!!) } } },
        { t -> act("Deleted “${plain(t.title).take(60)}”", "Not deleted") { live.deleteTask(t) } }) }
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

    val library = remember { Library(kept) }
    val covers = remember { Covers { t ->
        val at = t.cover.ifEmpty { if (t.path.endsWith(".md")) library.shows(t.path).orEmpty() else "" }.removePrefix("[[").removeSuffix("]]").substringBefore('|')
        if (at.isEmpty()) null else if (at.startsWith("http")) webPicture(File(context.cacheDir, "covers"), at) else library.picture(resolve(at, files) ?: at)
    } }
    val mail = remember { Mail(kept) }
    var letter by rememberSaveable(stateSaver = androidx.compose.runtime.saveable.Saver<Letter?, String>({ it?.saved().orEmpty() }, { if (it.isEmpty()) null else savedLetter(it) })) { mutableStateOf<Letter?>(null) }
    val talks = remember { mutableStateMapOf<Long, MailRow>() }
    var gone by remember { mutableStateOf<Set<Long>>(emptySet()) }
    /** A conversation goes from where it is: at once here, on the server behind it; a refusal brings it back. */
    fun away(id: Long, done: String, what: () -> (() -> Unit)) {
        val t = talks[id]?.thread ?: id
        gone = gone + t
        if (stack.lastOrNull()?.kind == Kind.TALK) stack.removeAt(stack.lastIndex)
        work.launch {
            withContext(Dispatchers.IO) { runCatching(what) }.fold({ back -> undo = done to { back(); gone = gone - t }; again++; delay(4000); gone = gone - t }) { gone = gone - t; say("Not done: ${said(it)}") }
        }
    }
    val mails = remember { MailActs({ away(it, "Archived") { mail.archive(it) } }, { away(it, "In the trash") { mail.trash(it) } }, { id, t -> away(id, "Snoozed") { mail.snooze(id, t) } }, { away(it, "In the inbox") { if (talks[it]?.role == "snoozed") { mail.unsnooze(it); {} } else mail.inbox(it) } }, { away(it, "Marked as spam") { mail.spam(it) } },
        { id, on -> change("Not marked") { mail.read(id, on) }; if (!on && stack.lastOrNull()?.kind == Kind.TALK) stack.removeAt(stack.lastIndex) }, { id, on -> talks[id]?.let { talks[id] = it.copy(starred = on) }; change("Not marked") { mail.star(id, on) } },
        { id -> work.launch { withContext(Dispatchers.IO) { runCatching { mail.note(id) } }.fold({ open(it) }) { say("Not saved: ${said(it)}") } } }) }
    fun begin(what: () -> Letter) { work.launch { withContext(Dispatchers.IO) { runCatching(what) }.fold({ letter = it }) { say("Not opened: ${said(it)}") } } }
    fun outside(to: String) { if (to.startsWith("mailto:")) letter = Letter(to = Uri.decode(to.removePrefix("mailto:").substringBefore('?'))) else follow("", to, false) }

    BackHandler(form == null && letter == null && (stack.isNotEmpty() || tab != Kind.TODAY)) { if (stack.isNotEmpty()) stack.removeAt(stack.lastIndex) else tab = Kind.TODAY }
    val at = stack.lastOrNull() ?: Place(tab)
    LaunchedEffect(at) { delay(300); door.settled(from) }
    Column(Modifier.fillMaxSize()) {
        Box(Modifier.weight(1f).fillMaxWidth().windowInsetsPadding(WindowInsets.safeDrawing.only(WindowInsetsSides.Top + WindowInsetsSides.Horizontal)), Alignment.TopCenter) { Box(Modifier.widthIn(max = if (LocalEInk.current) Dp.Unspecified else WIDEST).fillMaxSize().padding(top = if (LocalEInk.current) 10.dp else 0.dp)) { // no status bar there to keep the title off the edge
            val made = form
            val writing = letter
            if (writing != null) {
                val from = loaded(door, kept, Unit) { runCatching { mail.identities() }.getOrDefault(emptyList()) }.value.orEmpty()
                LetterScreen(writing, from, { q -> withContext(Dispatchers.IO) { runCatching { mail.contacts(q) }.getOrDefault(emptyList()) } }, { u -> withContext(Dispatchers.IO) { runCatching { chosenFile(context, u) } } }, { letter = it }, { l ->
                    letter = null
                    if (!l.empty) work.launch { withContext(Dispatchers.IO) { runCatching { mail.keep(l) } }.fold({ say("Kept as a draft"); again++ }) { letter = l; say("Not kept as a draft: ${said(it)}. Your text is still here.") } }
                }, { l -> letter = null; l.draft?.let { d -> change("The draft was not thrown away") { mail.discard(d) } } }) { l ->
                    withContext(Dispatchers.IO) { runCatching { mail.send(l) } }.fold({ refused -> letter = null; say(if (refused.isEmpty()) "Sent" else "Sent, but not to: $refused"); again++; null }) { "Not sent: ${said(it)}" }
                }
            } else if (made != null) {
                BackHandler { form = null }
                // asked while the form is open; an event being changed waits for no list
                val into = loaded(door, kept, Unit) { v -> runCatching { v.calendars() }.getOrElse { if (it is NotKept) throw it; emptyList() } }
                if (into.value == null && into.error == null) Quiet("Reading…")
                else EventForm(if (into.value.isNullOrEmpty() && made.old == null) made.copy(task = true) else made, into.value.orEmpty(), today, { form = null }) { d, scope ->
                    withContext(Dispatchers.IO) { runCatching { if (d.task) live.addTask(d.title, d.start.toLocalDate()) else if (d.old == null) live.create(d) else live.change(d, scope) } }.fold({ back ->
                        undo = (if (d.old != null) "Changed “${d.title.trim()}”" else "Added “${d.title.trim()}”") to back; day = d.start.toLocalDate(); again++; null
                    }) { "Not saved: ${said(it)}" }
                }
            } else held.SaveableStateProvider("${stack.size} ${at.kind} ${at.of} ${at.at}") { key(at) { CompositionLocalProvider(LocalFiles provides fileActions, LocalSignIn provides signIn, LocalCalendar provides acts, LocalNote provides NoteActions({ to, wiki -> follow("", to, wiki) })) { when (at.kind) {
                Kind.TODAY -> TodayScreen(today, loaded(door, kept, again to today) { v ->
                    val events = runCatching { v.events(today, today) }
                    todayOf(today, LocalTime.now(), v.dated(), events.getOrDefault(emptyList()), v.recent(), events.exceptionOrNull()?.let(::calendarSays))
                }, door.name(vault), tick, ::open, { work.launch { withContext(Dispatchers.IO) { runCatching { live.log(today) } }.fold(::edit) { say("The log could not be opened: ${it.message}") } } }, { go(Place(Kind.VAULTS)) }, retry, ::openAt) { context.startActivity(Intent(context, CaptureActivity::class.java)) }
                Kind.NOTES -> NotesScreen(loaded(door, kept, again) { it.projects() }, loaded(door, kept, again) { it.folder("") }, { go(Place(Kind.PROJECT, it.key)) }, { go(Place(Kind.FOLDER, it)) }, ::open,
                    { context.startActivity(Intent(context, EditorActivity::class.java).putExtra(EditorActivity.VAULT, vault).putExtra(EditorActivity.COMMAND, "ui.new")) }, retry)
                Kind.APPS -> {
                    val all = loaded(door, kept, again) { it.apps(door.screens, door.hasServer(vault), door.onServer(vault)) }
                    val unread = loaded(door, kept, again) { v -> runCatching { v.unread() }.getOrElse { if (it is NotKept) throw it; 0 } }.value ?: 0
                    val beside = remember(all.value, unread) { all.value.orEmpty().mapNotNull { a -> (if (a.mail && unread > 0) "$unread unread" else if (a.native != null) door.instead(a.id)?.let { "Opens $it" } else null)?.let { a.id to it } }.toMap() }
                    AppsScreen(all, beside, { a -> if (a.mail) go(Place(Kind.MAIL, MailBox.INBOX.name)) else if (a.library) go(Place(Kind.LIBRARY)) else if (a.native != null) door.show(from, a.id, a.native) else context.startActivity(Intent(context, EditorActivity::class.java).putExtra(EditorActivity.VAULT, vault).putExtra(EditorActivity.PLUGIN, a.id)) }, retry)
                }
                Kind.MAIL -> {
                    val box = MailBox.valueOf(at.of)
                    var words by rememberSaveable { mutableStateOf("") }
                    var asked by remember { mutableStateOf(words) }
                    var many by rememberSaveable { mutableIntStateOf(50) }
                    var round by remember { mutableIntStateOf(0) }
                    LaunchedEffect(words) { if (words != asked) { delay(350); asked = words } }
                    LaunchedEffect(Unit) { while (true) { delay(20_000); round++ } } // the engine hears of new mail by itself; this only looks
                    val rows = loaded(door, kept, listOf(again, round, asked, many)) { mail.list(box, asked, many) }
                    MailScreen(box, words, rows, gone, mail, LocalDateTime.now(), mails, { stack.removeAt(stack.lastIndex) }, { stack[stack.lastIndex] = Place(Kind.MAIL, it.name) }, { words = it }, { r ->
                        talks[r.id] = r
                        if (r.draft && r.count == 1) begin { mail.draft(r.id) } else go(Place(Kind.TALK, r.id.toString()))
                    }, { letter = Letter() }, { many += 50 }) { again++; change("Not read anew") { mail.fetch() } }
                }
                Kind.LIBRARY -> LibraryScreen(loaded(door, kept, again) { library.all() }, covers, { go(Place(Kind.THING, it.path)) }, { t -> withContext(Dispatchers.IO) { runCatching { library.matches(t) } } }, { t, m ->
                    withContext(Dispatchers.IO) { runCatching { library.add(t, m) } }.fold({ again++; go(Place(Kind.THING, it)); null }) { "Not added: ${said(it)}" }
                }, { context.startActivity(Intent(context, EditorActivity::class.java).putExtra(EditorActivity.VAULT, vault).putExtra(EditorActivity.PLUGIN, "catalog")) }, { stack.removeAt(stack.lastIndex) }, retry)
                Kind.THING -> {
                    val all = loaded(door, kept, again) { library.all() }
                    val t = all.value?.things?.firstOrNull { it.path == at.of }
                    if (t == null) Column { Bar(shownName(at.of), { stack.removeAt(stack.lastIndex) }); Quiet(all.error ?: if (all.value == null) "Reading…" else "It is not in the library any more.") }
                    else {
                        val sort = all.value.sorts[t.kind]
                        ThingScreen(t, sort, loaded(door, kept, again to t.path) { library.about(t, sort) }, covers, ThingActs(
                            { x, n -> act(if (n > 0) "Rated “${x.title}”" else "Rating taken away", "Not rated") { library.rate(x, sort!!, n); { library.rate(x, sort, x.rating) } } },
                            { x, s -> act("“${x.title}”: ${human(s).lowercase()}", "Not moved") { library.shelve(x, sort!!, s); { library.shelve(x, sort, x.shelf) } } },
                            { x -> say("Looking “${x.title}” up"); act("Its details are up to date", "Not looked up") { library.refresh(x); null } }, { open(it.path) }, ::outside), { stack.removeAt(stack.lastIndex) }, retry)
                    }
                }
                Kind.TALK -> {
                    val row = talks[at.of.toLong()]
                    if (row == null) Quiet("This conversation is not open any more.")
                    else TalkScreen(row, loaded(door, kept, again) { mail.talk(row.id) }, mail, LocalDateTime.now(), mails, { stack.removeAt(stack.lastIndex) }, { id, mode -> begin { mail.reply(id, mode) } }, { f ->
                        say("Fetching ${f.name}")
                        work.launch { withContext(Dispatchers.IO) { runCatching { openDownload(context, f, mail.file(f)) } }.fold({ if (!it) say("${f.name} is in Downloads: no app here opens it") }) { say("Not opened: ${said(it)}") } }
                    }, { id, how -> act("Answered: the organiser is told", "Not answered") { mail.answer(id, how); null } }, ::outside, { id -> begin { mail.draft(id) } }, retry)
                }
                Kind.SEARCH -> SearchScreen(words, { words = it }, found(door, live, words, again), ::open, ::openAt)
                Kind.CALENDAR -> {
                    val first = monthStart(day)
                    val got = loaded(door, kept, again to first) { v ->
                        val events = runCatching { v.events(first, first.plusDays(MONTH_DAYS - 1L)) }
                        Month(first, days(first, MONTH_DAYS, today, events.getOrDefault(emptyList()), v.dated()), events.exceptionOrNull()?.let(::calendarSays))
                    }
                    CalendarScreen(day, today, Loaded(got.value?.takeIf { it.first == first }?.days, got.error, got.signedOut), got.value?.missing, { day = it }, tick, ::open, retry, ::openAt, wholeMonth) { wholeMonth = it }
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
            } } } } }
        }
        HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
        undo?.let { (words, back) -> UndoBar(words) { undo = null; work.launch { withContext(Dispatchers.IO) { runCatching(back) }.onFailure { say("Not undone: ${said(it)}") }; again++ } } }
        NowPlaying(door, from)
        NavigationBar(containerColor = MaterialTheme.colorScheme.surface) {
            for (t in TABS) NavigationBarItem(tab == t.kind, { stack.clear(); tab = t.kind }, { Icon(t.icon, null) }, label = { Text(t.name) })
        }
    }
}

/** On a tablet the page stays a page: lines no longer than are read with ease. */
private val WIDEST = 760.dp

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
