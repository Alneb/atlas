package org.atlas.phone

import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.IntrinsicSize
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyListState
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.Button
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.delay
import java.time.LocalDate
import java.time.format.DateTimeFormatter
import java.time.format.TextStyle
import java.util.Locale

internal val CLOCK = DateTimeFormatter.ofPattern("HH:mm")
internal fun dayMonth(d: LocalDate) = d.format(DateTimeFormatter.ofPattern("d MMM", Locale.ENGLISH))
fun dayName(d: LocalDate, today: LocalDate): String = when (d) {
    today -> "Today"; today.plusDays(1) -> "Tomorrow"; today.minusDays(1) -> "Yesterday"
    else -> d.format(DateTimeFormatter.ofPattern(if (d.year == today.year) "EEE d MMM" else "EEE d MMM yyyy", Locale.ENGLISH))
}
internal fun span(e: Event, day: LocalDate): String {
    if (e.allDay) return "All day"
    val a = if (e.start.toLocalDate() < day) "…" else e.start.format(CLOCK)
    val b = if (e.end.toLocalDate() > day) "…" else e.end.format(CLOCK)
    return "$a – $b"
}

/** A thing being read from the vault: what is known so far, and why the last try failed. */
data class Loaded<T>(val value: T? = null, val error: String? = null, val signedOut: Boolean = false)
/** Signs in to the open vault's server again; null for a folder on this phone. */
val LocalSignIn = staticCompositionLocalOf<(() -> Unit)?> { null }

@Composable
internal fun <T> LazyScreen(from: Loaded<T>, retry: () -> Unit, list: LazyListState = rememberLazyListState(), content: androidx.compose.foundation.lazy.LazyListScope.(T) -> Unit) {
    val v = from.value
    LazyColumn(Modifier.fillMaxSize(), list, contentPadding = PaddingValues(bottom = 24.dp)) {
        if (from.error != null) item { Row(Modifier.fillMaxWidth().padding(start = 20.dp, end = 8.dp), verticalAlignment = Alignment.CenterVertically) {
            Text(if (v == null) from.error else "Not up to date: ${from.error}", Modifier.weight(1f), style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.error)
            val signIn = LocalSignIn.current.takeIf { from.signedOut }
            TextButton(signIn ?: retry) { Text(if (signIn == null) "Try again" else "Sign in") }
        } }
        if (v != null) content(v) else if (from.error == null) item { Quiet("Reading…") }
    }
}

@Composable
fun TodayScreen(day: LocalDate, from: Loaded<Today>, vault: String, tick: (Task, () -> Unit) -> Unit, open: (String) -> Unit, log: () -> Unit, vaults: () -> Unit, retry: () -> Unit, openAt: (String, Int) -> Unit = { p, _ -> open(p) }, capture: () -> Unit = {}) = Column(Modifier.fillMaxSize()) {
    Bar(day.format(DateTimeFormatter.ofPattern("EEEE d MMMM", Locale.ENGLISH)), under = vault) { IconButton(capture) { Icon(Icons.Plus, "Capture") }; IconButton(vaults) { Icon(Icons.Vault, "Vaults") } }
    var all by rememberSaveable { mutableStateOf(false) }
    LazyScreen(from, retry) { t ->
        if (t.events.isNotEmpty()) { item { Part("Calendar") }; items(t.events) { EventLine(it, day, open) } }
        item { Part("To do today") }
        if (t.today.isEmpty()) item { Quiet("Nothing is due today.") }
        items(t.today, key = { "${it.path}:${it.line}" }) { TaskLine(it, day, tick, openAt) }
        if (t.overdue.isNotEmpty()) {
            item { Part("Late · ${t.overdue.size}", if (t.overdue.size > 3) (if (all) "Show fewer" else "Show all") else "") { all = !all } }
            items(if (all) t.overdue else t.overdue.takeLast(3).reversed(), key = { "${it.path}:${it.line}" }) { TaskLine(it, day, tick, openAt) }
        }
        if (t.soon.isNotEmpty()) { item { Part("Next 7 days") }; items(t.soon, key = { "${it.path}:${it.line}" }) { TaskLine(it, day, tick, openAt) } }
        item { Part("Changed lately", "Today's log", log) }
        items(t.recent) { FileLine(it, shownName(it), it.substringBeforeLast('/', "")) { open(it) } }
        t.noCalendar?.let { item { Quiet(it) } }
    }
}

@Composable
fun NotesScreen(projects: Loaded<List<Project>>, top: Loaded<List<Entry>>, enter: (Project) -> Unit, folder: (String) -> Unit, open: (String) -> Unit, new: () -> Unit, retry: () -> Unit) = Column(Modifier.fillMaxSize()) {
    Bar("Notes") { TextButton(new) { Text("New note") } }
    var all by rememberSaveable { mutableStateOf(false) }
    LazyScreen(Loaded(top.value, top.error ?: projects.error, top.signedOut || projects.signedOut), retry) { entries ->
        val list = projects.value.orEmpty()
        if (list.isNotEmpty()) {
            item { Part("Projects", if (list.size > 6) (if (all) "Show fewer" else "Show all ${list.size}") else "") { all = !all } }
            items(if (all) list else list.take(6), key = { "project ${it.key}" }) { p ->
                Line(p.title, listOf(count(p.notes.size, "note"), count(p.runs.size, "run"), count(p.papers.size, "paper")).filter { it.isNotEmpty() }.joinToString(" · "), Icons.Project, lines = 1) { enter(p) }
            }
        }
        item { Part(if (entries.all { it.folder }) "Folders" else "Folders and files") }
        entries(entries, folder, open)
    }
}
/** The vault's plugins that open by themselves. `beside`: what is new in one of them, or which app opens in its place. */
@Composable
fun AppsScreen(from: Loaded<List<PluginPage>>, beside: Map<String, String>, app: (PluginPage) -> Unit, retry: () -> Unit) = Column(Modifier.fillMaxSize()) {
    val scheme = MaterialTheme.colorScheme
    Bar("Apps")
    BoxWithConstraints(Modifier.fillMaxSize()) {
        val columns = (maxWidth / 165.dp).toInt().coerceIn(2, 5)
        LazyScreen(from, retry) { all ->
            if (all.isEmpty()) item { Quiet("No plugin of this vault has a page of its own. Plugins are added in Settings.") }
            items(all.chunked(columns), key = { it.first().id }) { row ->
                Row(Modifier.fillMaxWidth().height(IntrinsicSize.Min).padding(start = 16.dp, end = 16.dp, top = 12.dp), Arrangement.spacedBy(12.dp)) {
                    for (a in row) {
                        val shape = RoundedCornerShape(14.dp)
                        Column(Modifier.weight(1f).fillMaxHeight().clip(shape).ground(shape).clickable { app(a) }.padding(16.dp)) {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                Icon(Icons.named(a.icon), null, Modifier.size(28.dp), tint = scheme.primary)
                                beside[a.id]?.let { Text(it, Modifier.weight(1f).padding(start = 8.dp), style = MaterialTheme.typography.bodySmall, color = scheme.primary, textAlign = androidx.compose.ui.text.style.TextAlign.End, maxLines = 1, overflow = TextOverflow.Ellipsis) }
                            }
                            Text(a.title, Modifier.padding(top = 12.dp), style = MaterialTheme.typography.titleMedium, maxLines = 1, overflow = TextOverflow.Ellipsis)
                            if (a.about.isNotEmpty()) Text(a.about, Modifier.padding(top = 2.dp), style = MaterialTheme.typography.bodySmall, color = scheme.onSurfaceVariant, maxLines = 2, overflow = TextOverflow.Ellipsis)
                        }
                    }
                    repeat(columns - row.size) { Spacer(Modifier.weight(1f)) }
                }
            }
        }
    }
}

private fun count(n: Int, of: String) = if (n == 0) "" else if (n == 1) "1 $of" else "$n ${of}s"

private fun androidx.compose.foundation.lazy.LazyListScope.entries(all: List<Entry>, folder: (String) -> Unit, open: (String) -> Unit) {
    items(all, key = { "file ${it.path}" }) { e ->
        FileLine(e.path, if (e.folder) e.name else e.name.removeSuffix(".md"), folder = e.folder) { if (e.folder) folder(e.path) else open(e.path) }
    }
}

@Composable
fun FolderScreen(path: String, from: Loaded<List<Entry>>, back: () -> Unit, folder: (String) -> Unit, open: (String) -> Unit, retry: () -> Unit) = Column(Modifier.fillMaxSize()) {
    Bar(path.substringAfterLast('/'), back, path.substringBeforeLast('/', ""))
    HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
    LazyScreen(from, retry) { if (it.isEmpty()) item { Quiet("This folder is empty.") }; entries(it, folder, open) }
}

@Composable
fun ProjectScreen(p: Project, back: () -> Unit, folder: (String) -> Unit, open: (String) -> Unit) = Column(Modifier.fillMaxSize()) {
    Bar(p.title, back) { p.note?.let { TextButton({ open(it) }) { Text("Its note") } } }
    LazyColumn(Modifier.fillMaxSize(), contentPadding = PaddingValues(bottom = 24.dp)) {
        fun group(title: String, list: List<Item>) {
            if (list.isEmpty()) return
            item { Part("$title · ${list.size}") }
            items(list) { FileLine(it.path, it.title, it.status, end = shortDate(it.date), lines = 2) { open(it.path) } }
        }
        group("Notes", p.notes); group("Runs", p.runs); group("Papers", p.papers)
        if (p.folder != null) { item { Part("Files") }; item { Line(p.folder, icon = Icons.Folder, lines = 1) { folder(p.folder) } } }
        if (p.notes.isEmpty() && p.runs.isEmpty() && p.papers.isEmpty() && p.folder == null) item { Quiet("Nothing names this project yet.") }
    }
}

@Composable
fun SearchScreen(words: String, type: (String) -> Unit, from: Loaded<Hits>, open: (String) -> Unit, openAt: (String, Int) -> Unit = { p, _ -> open(p) }) = Column(Modifier.fillMaxSize()) {
    val focus = remember { FocusRequester() }
    val keyboard = LocalFocusManager.current
    LaunchedEffect(Unit) { if (words.isEmpty()) runCatching { focus.requestFocus() } }
    OutlinedTextField(words, type, Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 10.dp).focusRequester(focus), singleLine = true,
        placeholder = { Text("Search your notes") }, leadingIcon = { Icon(Icons.Search, null) },
        trailingIcon = if (words.isEmpty()) null else ({ IconButton({ type("") }) { Icon(Icons.Close, "Clear") } }),
        shape = RoundedCornerShape(12.dp), keyboardOptions = KeyboardOptions(imeAction = ImeAction.Search), keyboardActions = KeyboardActions(onSearch = { keyboard.clearFocus() }))
    val h = from.value
    LazyColumn(Modifier.fillMaxSize(), contentPadding = PaddingValues(bottom = 24.dp)) {
        from.error?.let { item { Quiet(it); LocalSignIn.current?.takeIf { from.signedOut }?.let { go -> TextButton(go, Modifier.padding(start = 8.dp)) { Text("Sign in") } } } }
        if (words.isBlank() || h == null) return@LazyColumn
        if (h.files.isEmpty() && h.lines.isEmpty()) item { Quiet("Nothing has “$words”.") }
        if (h.files.isNotEmpty()) { item { Part("Names") }; items(h.files.take(12)) { FileLine(it, shownName(it), it.substringBeforeLast('/', "")) { open(it) } } }
        // a note once, and not again under the names
        val inside = h.lines.filter { it.path !in h.files.take(12) }.distinctBy { it.path }.take(60)
        if (inside.isNotEmpty()) { item { Part("Inside notes") }; items(inside) { Line(shownName(it.path), plain(it.text.trimStart('#', '>', '-', '*', ' ')), Icons.File, mark = words) { openAt(it.path, it.line) } } }
    }
}

/** A second version of the note: read it, then choose. */
@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun AsideCard(a: Aside, read: () -> Unit, choose: (Boolean) -> Unit) = Column(Modifier.fillMaxWidth().background(MaterialTheme.colorScheme.surfaceVariant).padding(start = 20.dp, end = 12.dp, top = 12.dp, bottom = 4.dp)) {
    Text("Two devices changed the same lines of this note. The other version is kept: from ${a.device}, ${dayMonth(a.made.toLocalDate())} at ${a.made.format(DateTimeFormatter.ofPattern("HH:mm"))}.", style = MaterialTheme.typography.bodyMedium)
    FlowRow {
        TextButton(read, contentPadding = PaddingValues(end = 16.dp)) { Text("Read the other") }
        TextButton({ choose(false) }) { Text("Keep this one") }
        TextButton({ choose(true) }) { Text("Use the other") }
    }
}

@Composable
fun NoteScreen(path: String, from: Loaded<Note>, mentions: List<Mention>, actions: NoteActions, back: () -> Unit, open: (String) -> Unit, retry: () -> Unit, asides: List<Aside> = emptyList(), settle: (Aside, Boolean) -> Unit = { _, _ -> }, at: Spot? = null, openAt: (String, Int) -> Unit = { p, _ -> open(p) }) = Column(Modifier.fillMaxSize()) {
    val views = remember(from.value) { from.value?.blocks.orEmpty().filterIsInstance<Block.View>().map { it.type } }
    Bar(if ("daily.header" in views) dayTitle(path) else shownName(path), back, path.substringBeforeLast('/', "")) {
        IconButton(actions.edit) { Icon(Icons.Edit, "Edit") }
        if (LocalFiles.current != null) {
            var menu by remember { mutableStateOf(false) }
            Box { IconButton({ menu = true }) { Icon(Icons.More, "More") }; FileMenu(path, false, menu) { menu = false } }
        }
    }
    HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
    var props by rememberSaveable(path) { mutableStateOf(false) }
    val list = rememberLazyListState()
    // gone to once, when the note is first read: coming back to it later keeps where it was left
    var arrived by rememberSaveable(path) { mutableStateOf(at == null) }
    var lit by remember { mutableStateOf<Int?>(null) }
    LaunchedEffect(from.value) {
        val n = from.value ?: return@LaunchedEffect
        if (arrived || at == null) return@LaunchedEffect
        arrived = true
        val block = n.blockAt(at) ?: return@LaunchedEffect
        val shown = block - (if (n.saysItsName(path)) 1 else 0)
        // what stands above the text: a failed read, the other versions, the properties
        if (shown > 0) list.scrollToItem(shown + (if (from.error != null) 1 else 0) + asides.size + (if (n.properties.isNotEmpty()) 1 else 0))
        lit = shown
    }
    LaunchedEffect(lit) { if (lit != null) { delay(1200); lit = null } }
    CompositionLocalProvider(LocalNote provides actions) {
        LazyScreen(from, retry, list) { n ->
            // a note that begins with its own name: the bar has said it
            val body = if (n.saysItsName(path)) n.blocks.drop(1) else n.blocks
            items(asides, key = { it.path }) { AsideCard(it, { open(it.path) }) { other -> settle(it, other) } }
            if (n.properties.isNotEmpty()) item { Column(Modifier.fillMaxWidth().clickable { props = !props }.padding(horizontal = 20.dp, vertical = 10.dp)) {
                // a paper's or a film's own block says these already
                if (!props) Text(if ("library.paper" in views || "catalog.item" in views) "Properties" else n.properties.take(3).joinToString(" · ") { (k, v) -> v.joinToString(", ", transform = ::plain).ifEmpty { k } }, maxLines = 1, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                else for ((k, v) in n.properties) Row(Modifier.padding(vertical = 3.dp)) {
                    Text(k, Modifier.width(96.dp), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    Words(v.joinToString(", "), style = MaterialTheme.typography.bodySmall)
                }
            } }
            if (body.isEmpty()) item { Quiet("This note is empty.") }
            itemsIndexed(body) { i, b -> Box(Modifier.fillMaxWidth().background(light(i == lit)).padding(horizontal = 20.dp)) { if (b is Block.View) OwnView(b.type, path, n) else NoteBlock(b) } }
            if (mentions.isNotEmpty()) {
                item { Part("Linked from · ${mentions.size}") }
                items(mentions.take(30)) { Line(shownName(it.path), plain(it.text)) { openAt(it.path, it.line) } }
            }
        }
    }
}

private fun Note.saysItsName(path: String) = (blocks.firstOrNull() as? Block.Heading)?.text == shownName(path)

/** The place just come to, tinted for a moment. */
@Composable
private fun light(on: Boolean) = if (LocalEInk.current) MaterialTheme.colorScheme.surface.copy(alpha = 0f) else animateColorAsState(MaterialTheme.colorScheme.primaryContainer.copy(alpha = if (on) 1f else 0f), tween(if (on) 0 else 700), label = "place").value

/** A line's words alone. */
fun plain(s: String): String = spans(s).joinToString("") { when (it) { is Span.Text -> it.text; is Span.Link -> it.text; is Span.Code -> it.text; is Span.Math -> it.tex; is Span.Tag -> it.text } }

/** An ISO day as the other lists say it, with its year when that is another; anything else as it stands. */
internal fun shortDate(s: String, now: LocalDate = LocalDate.now()): String = runCatching { LocalDate.parse(s) }.getOrNull()?.let { if (it.year == now.year) dayMonth(it) else "${dayMonth(it)} ${it.year}" } ?: s

/** The vaults: those this phone knows, those found in its folders, a server's. */
/** How capture stands on this phone, and Android's own screens that change it. */
/** Reminders with the app closed: on or off, and whether Android lets the app show them. */
class ReminderSetup(val on: Boolean, val allowed: Boolean, val turn: (Boolean) -> Unit, val allow: () -> Unit)

class CaptureSetup(val on: Boolean, val players: Boolean, val turnOn: () -> Unit, val allowPlayers: () -> Unit, val ways: CaptureMore? = null)

/** The box's other ways in, each on or off, and the captures still waiting for a server. */
class CaptureMore(val icon: Boolean, val notice: Boolean, val waiting: Int, val setIcon: (Boolean) -> Unit, val setNotice: (Boolean) -> Unit, val tile: (() -> Unit)?, val send: () -> Unit)

@Composable
fun VaultsScreen(known: List<Pair<String, String>>, found: List<Pair<String, String>>?, current: String?, mayRead: Boolean, use: (String) -> Unit, allow: () -> Unit, server: () -> Unit, back: (() -> Unit)?, sync: Sync? = null, syncNow: () -> Unit = {}, settings: (() -> Unit)? = null, capture: CaptureSetup? = null, reminders: ReminderSetup? = null, details: ((String) -> Unit)? = null, readers: Pair<String, String>? = null) = Column(Modifier.fillMaxSize()) {
    Bar(if (back == null) "Choose your vault" else "Vaults", back)
    LazyColumn(Modifier.fillMaxSize(), contentPadding = PaddingValues(bottom = 24.dp)) {
        if (settings != null) {
            item { Part("This vault", if (sync?.own == true && !sync.busy) "Sync now" else "", syncNow) }
            if (sync != null) item { Row(Modifier.fillMaxWidth().padding(horizontal = 20.dp, vertical = 9.dp)) {
                val color = if (sync.trouble) MaterialTheme.colorScheme.error else MaterialTheme.colorScheme.onSurfaceVariant
                Icon(Icons.Sync, null, Modifier.padding(end = 14.dp).size(20.dp), tint = color)
                Text(sync.words, style = MaterialTheme.typography.bodyMedium, color = if (sync.trouble) color else MaterialTheme.colorScheme.onSurface)
            } }
            item { Line("Settings", icon = Icons.Settings) { settings() } }
            readers?.let { (where, why) -> item { Part("PDFs and drawings") }; item { Line(where, why, Icons.File, "", 2) } }
        }
        if (known.isNotEmpty()) { item { Part("On this device") }; items(known) { (name, path) -> Row(verticalAlignment = Alignment.CenterVertically) {
            Box(Modifier.weight(1f)) { Line(name, path, Icons.Vault, if (path == current) "In use" else "", 1, hold = if (details == null) null else ({ details(path) })) { use(path) } }
            if (details != null) IconButton({ details(path) }, Modifier.padding(end = 8.dp)) { Icon(Icons.More, "About $name") }
        } } }
        val others = found.orEmpty().filter { f -> known.none { it.second == f.second } }
        if (others.isNotEmpty()) { item { Part("Found in your folders") }; items(others) { (name, path) -> Line(name, path, Icons.Folder, "", 1) { use(path) } } }
        if (capture != null) {
            item { Part("Capture over any app") }
            item { Line(if (capture.on) "Hold both volume keys" else "Turn it on", if (capture.on) "Or press the accessibility button. Android's settings choose which." else "Android asks you to allow “Atlas: capture”, then holds the volume keys for it.", Icons.Plus, if (capture.on) "On" else "", 3) { capture.turnOn() } }
            if (!capture.players) item { Line("Link the exact video or song", "Android calls this notification access. Atlas only asks what is playing.", Icons.Play, "", 2) { capture.allowPlayers() } }
            capture.ways?.let { w ->
                if (w.waiting > 0) item { Line(if (w.waiting == 1) "1 capture not sent yet" else "${w.waiting} captures not sent yet", "Kept on the device until the server answers. Tap to try now.", Icons.Sync, "", 2) { w.send() } }
                if (w.tile != null) item { Line("Add it to the quick settings", "", Icons.Plus, "", 1) { w.tile.invoke() } }
                item { Line("Capture icon", "Its own icon among your apps.", Icons.Plus, if (w.icon) "On" else "Off", 2) { w.setIcon(!w.icon) } }
                item { Line("Always in the notifications", "A quiet one, on the lock screen too.", Icons.Bell, if (w.notice) "On" else "Off", 2) { w.setNotice(!w.notice) } }
            }
        }
        if (reminders != null) {
            item { Part("Reminders") }
            item { Line("Remind me with Atlas closed", if (reminders.on) "For the vaults kept on this device. Tap to turn it off." else "For the vaults kept on this device.", Icons.Bell, if (reminders.on) "On" else "Off", 3) { reminders.turn(!reminders.on) } }
            if (reminders.on && !reminders.allowed) item { Line("Android hides them", "Allow Atlas to show notifications.", Icons.Settings, "", 2) { reminders.allow() } }
        }
        item { Part("Add a vault") }
        if (!mayRead) item { Column(Modifier.padding(horizontal = 20.dp, vertical = 8.dp)) {
            Text("Your vaults are ordinary folders. Android asks you to let Atlas read them.", style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
            Button(allow, Modifier.padding(top = 10.dp)) { Text("Allow access to folders") }
        } } else if (found == null) item { Quiet("Looking in your folders…") }
        else if (others.isEmpty() && known.isEmpty()) item { Quiet("No vault found in this device's folders.") }
        item { OutlinedButton(server, Modifier.padding(horizontal = 20.dp, vertical = 8.dp)) { Text("Connect to a server") } }
    }
}
