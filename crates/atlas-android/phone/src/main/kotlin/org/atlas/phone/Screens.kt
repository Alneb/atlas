package org.atlas.phone

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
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
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.itemsIndexed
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
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.unit.dp
import java.time.LocalDate
import java.time.format.DateTimeFormatter
import java.time.format.TextStyle
import java.util.Locale

private val CLOCK = DateTimeFormatter.ofPattern("HH:mm")
private fun dayMonth(d: LocalDate) = d.format(DateTimeFormatter.ofPattern("d MMM", Locale.ENGLISH))
fun dayName(d: LocalDate, today: LocalDate): String = when (d) {
    today -> "Today"; today.plusDays(1) -> "Tomorrow"; today.minusDays(1) -> "Yesterday"
    else -> d.format(DateTimeFormatter.ofPattern(if (d.year == today.year) "EEE d MMM" else "EEE d MMM yyyy", Locale.ENGLISH))
}
private fun span(e: Event, day: LocalDate): String {
    if (e.allDay) return "All day"
    val a = if (e.start.toLocalDate() < day) "…" else e.start.format(CLOCK)
    val b = if (e.end.toLocalDate() > day) "…" else e.end.format(CLOCK)
    return "$a – $b"
}

/** A thing being read from the vault: what is known so far, and why the last try failed. */
data class Loaded<T>(val value: T? = null, val error: String? = null)

@Composable
private fun <T> LazyScreen(from: Loaded<T>, retry: () -> Unit, content: androidx.compose.foundation.lazy.LazyListScope.(T) -> Unit) {
    val v = from.value
    LazyColumn(Modifier.fillMaxSize(), contentPadding = PaddingValues(bottom = 24.dp)) {
        if (from.error != null) item { Row(Modifier.fillMaxWidth().padding(start = 20.dp, end = 8.dp), verticalAlignment = Alignment.CenterVertically) {
            Text(if (v == null) from.error else "Not up to date: ${from.error}", Modifier.weight(1f), style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.error)
            TextButton(retry) { Text("Try again") }
        } }
        if (v != null) content(v) else if (from.error == null) item { Quiet("Reading…") }
    }
}

@Composable
private fun EventLine(e: Event, day: LocalDate, open: (String) -> Unit) = Line(
    e.title, listOf(span(e, day), e.place).filter { it.isNotEmpty() }.joinToString(" · "),
    lead = { Box(Modifier.padding(end = 14.dp).width(3.dp).height(34.dp).background(MaterialTheme.colorScheme.primary, RoundedCornerShape(2.dp))) },
    click = if (e.note.isEmpty()) null else ({ open(e.note) }),
)

@Composable
private fun TaskLine(t: Task, today: LocalDate, tick: (Task) -> Unit, open: (String) -> Unit) = Line(
    spans(t.title).joinToString("") { when (it) { is Span.Text -> it.text; is Span.Link -> it.text; is Span.Code -> it.text; is Span.Math -> it.tex; is Span.Tag -> it.text } },
    end = t.due?.let { if (it == today) "" else if (it < today) dayMonth(it) else dayName(it, today) } ?: "",
    lead = { Tick(false, Modifier.padding(end = 0.dp)) { tick(t) }; Box(Modifier.width(14.dp)) }, click = { open(t.path) },
)

@Composable
fun TodayScreen(day: LocalDate, from: Loaded<Today>, vault: String, tick: (Task) -> Unit, open: (String) -> Unit, log: () -> Unit, vaults: () -> Unit, retry: () -> Unit) = Column(Modifier.fillMaxSize()) {
    Bar(day.format(DateTimeFormatter.ofPattern("EEEE d MMMM", Locale.ENGLISH)), under = vault) { IconButton(vaults) { Icon(Icons.Vault, "Vaults") } }
    var all by rememberSaveable { mutableStateOf(false) }
    LazyScreen(from, retry) { t ->
        if (t.events.isNotEmpty()) { item { Part("Calendar") }; items(t.events) { EventLine(it, day, open) } }
        item { Part("To do today") }
        if (t.today.isEmpty()) item { Quiet("Nothing is due today.") }
        items(t.today, key = { "${it.path}:${it.line}" }) { TaskLine(it, day, tick, open) }
        if (t.overdue.isNotEmpty()) {
            item { Part("Late · ${t.overdue.size}", if (t.overdue.size > 3) (if (all) "Show fewer" else "Show all") else "") { all = !all } }
            items(if (all) t.overdue else t.overdue.takeLast(3).reversed(), key = { "${it.path}:${it.line}" }) { TaskLine(it, day, tick, open) }
        }
        if (t.soon.isNotEmpty()) { item { Part("Next 7 days") }; items(t.soon, key = { "${it.path}:${it.line}" }) { TaskLine(it, day, tick, open) } }
        item { Part("Notes", "Today's log", log) }
        items(t.recent) { Line(shownName(it), it.substringBeforeLast('/', ""), Icons.File, lines = 1) { open(it) } }
        t.noCalendar?.let { item { Quiet(it) } }
    }
}

@Composable
fun NotesScreen(projects: Loaded<List<Project>>, top: Loaded<List<Entry>>, enter: (Project) -> Unit, folder: (String) -> Unit, open: (String) -> Unit, new: () -> Unit, retry: () -> Unit) = Column(Modifier.fillMaxSize()) {
    Bar("Notes") { TextButton(new) { Text("New note") } }
    var all by rememberSaveable { mutableStateOf(false) }
    LazyScreen(Loaded(top.value, top.error ?: projects.error), retry) { entries ->
        val list = projects.value.orEmpty()
        if (list.isNotEmpty()) {
            item { Part("Projects", if (list.size > 6) (if (all) "Show fewer" else "Show all ${list.size}") else "") { all = !all } }
            items(if (all) list else list.take(6), key = { "project ${it.key}" }) { p ->
                Line(p.title, listOf(count(p.notes.size, "note"), count(p.runs.size, "run"), count(p.papers.size, "paper")).filter { it.isNotEmpty() }.joinToString(" · "), Icons.Project, lines = 1) { enter(p) }
            }
        }
        item { Part("Folders") }
        entries(entries, folder, open)
    }
}
private fun count(n: Int, of: String) = if (n == 0) "" else if (n == 1) "1 $of" else "$n ${of}s"

private fun androidx.compose.foundation.lazy.LazyListScope.entries(all: List<Entry>, folder: (String) -> Unit, open: (String) -> Unit) {
    items(all, key = { "file ${it.path}" }) { e ->
        Line(if (e.folder) e.name else e.name.removeSuffix(".md"), icon = if (e.folder) Icons.Folder else Icons.File, lines = 1) { if (e.folder) folder(e.path) else open(e.path) }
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
            items(list) { Line(it.title, it.status, Icons.File, it.date) { open(it.path) } }
        }
        group("Notes", p.notes); group("Runs", p.runs); group("Papers", p.papers)
        if (p.folder != null) { item { Part("Files") }; item { Line(p.folder, icon = Icons.Folder, lines = 1) { folder(p.folder) } } }
        if (p.notes.isEmpty() && p.runs.isEmpty() && p.papers.isEmpty() && p.folder == null) item { Quiet("Nothing names this project yet.") }
    }
}

@Composable
fun SearchScreen(words: String, type: (String) -> Unit, from: Loaded<Hits>, open: (String) -> Unit) = Column(Modifier.fillMaxSize()) {
    val focus = remember { FocusRequester() }
    val keyboard = LocalFocusManager.current
    LaunchedEffect(Unit) { if (words.isEmpty()) runCatching { focus.requestFocus() } }
    OutlinedTextField(words, type, Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 10.dp).focusRequester(focus), singleLine = true,
        placeholder = { Text("Search your notes") }, leadingIcon = { Icon(Icons.Search, null) },
        trailingIcon = if (words.isEmpty()) null else ({ IconButton({ type("") }) { Icon(Icons.Close, "Clear") } }),
        shape = RoundedCornerShape(12.dp), keyboardOptions = KeyboardOptions(imeAction = ImeAction.Search), keyboardActions = KeyboardActions(onSearch = { keyboard.clearFocus() }))
    val h = from.value
    LazyColumn(Modifier.fillMaxSize(), contentPadding = PaddingValues(bottom = 24.dp)) {
        from.error?.let { item { Quiet(it) } }
        if (words.isBlank() || h == null) return@LazyColumn
        if (h.files.isEmpty() && h.lines.isEmpty()) item { Quiet("Nothing has “$words”.") }
        if (h.files.isNotEmpty()) { item { Part("Names") }; items(h.files.take(12)) { Line(shownName(it), it.substringBeforeLast('/', ""), Icons.File, lines = 1) { open(it) } } }
        // a note once, and not again under the names
        val inside = h.lines.filter { it.path !in h.files.take(12) }.distinctBy { it.path }.take(60)
        if (inside.isNotEmpty()) { item { Part("Inside notes") }; items(inside) { Line(shownName(it.path), it.text) { open(it.path) } } }
    }
}

@Composable
fun CalendarScreen(at: LocalDate, today: LocalDate, from: Loaded<List<Day>>, missing: String?, go: (LocalDate) -> Unit, tick: (Task) -> Unit, open: (String) -> Unit, retry: () -> Unit) = Column(Modifier.fillMaxSize()) {
    val monday = at.minusDays((at.dayOfWeek.value - 1).toLong())
    Bar(at.format(DateTimeFormatter.ofPattern("MMMM yyyy", Locale.ENGLISH))) {
        if (at != today) TextButton({ go(today) }) { Text("Today") }
        IconButton({ go(at.minusDays(7)) }) { Icon(Icons.Before, "The week before") }
        IconButton({ go(at.plusDays(7)) }) { Icon(Icons.Next, "The week after") }
    }
    Row(Modifier.fillMaxWidth().padding(horizontal = 12.dp), Arrangement.SpaceBetween) {
        for (i in 0L..6L) {
            val d = monday.plusDays(i); val on = d == at
            val busy = from.value?.any { it.date == d && (it.events.isNotEmpty() || it.tasks.isNotEmpty()) } == true
            Column(Modifier.weight(1f).clip(RoundedCornerShape(10.dp)).background(if (on) MaterialTheme.colorScheme.primaryContainer else MaterialTheme.colorScheme.surface).clickable { go(d) }.padding(vertical = 7.dp), horizontalAlignment = Alignment.CenterHorizontally) {
                Text(d.dayOfWeek.getDisplayName(TextStyle.SHORT, Locale.ENGLISH), style = MaterialTheme.typography.labelMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
                Text("${d.dayOfMonth}", style = MaterialTheme.typography.bodyLarge.copy(fontWeight = if (d == today) FontWeight.Bold else FontWeight.Normal), color = if (d == today) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.onSurface)
                Box(Modifier.padding(top = 2.dp).size(5.dp).background(if (busy) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.surface.copy(alpha = 0f), CircleShape))
            }
        }
    }
    LazyScreen(from, retry) { all ->
        if (missing != null) item { Quiet(missing) }
        val days = all.filter { it.date >= at && (it.date == at || it.events.isNotEmpty() || it.tasks.isNotEmpty()) }
        for (d in days.ifEmpty { listOf(Day(at, emptyList(), emptyList())) }) {
            item(key = "day ${d.date}") { Part(dayName(d.date, today)) }
            if (d.events.isEmpty() && d.tasks.isEmpty()) item { Quiet("Nothing planned.") }
            items(d.events) { EventLine(it, d.date, open) }
            items(d.tasks) { TaskLine(it.copy(due = null), today, tick, open) }
        }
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
fun NoteScreen(path: String, from: Loaded<Note>, mentions: List<Mention>, actions: NoteActions, back: () -> Unit, open: (String) -> Unit, retry: () -> Unit, asides: List<Aside> = emptyList(), settle: (Aside, Boolean) -> Unit = { _, _ -> }) = Column(Modifier.fillMaxSize()) {
    val views = remember(from.value) { from.value?.blocks.orEmpty().filterIsInstance<Block.View>().map { it.type } }
    Bar(if ("daily.header" in views) dayTitle(path) else shownName(path), back, path.substringBeforeLast('/', "")) { IconButton(actions.edit) { Icon(Icons.Edit, "Edit") } }
    HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
    var props by rememberSaveable(path) { mutableStateOf(false) }
    CompositionLocalProvider(LocalNote provides actions) {
        LazyScreen(from, retry) { n ->
            // a note that begins with its own name: the bar has said it
            val body = if ((n.blocks.firstOrNull() as? Block.Heading)?.text == shownName(path)) n.blocks.drop(1) else n.blocks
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
            itemsIndexed(body) { _, b -> Box(Modifier.padding(horizontal = 20.dp)) { if (b is Block.View) OwnView(b.type, path, n) else NoteBlock(b) } }
            if (mentions.isNotEmpty()) {
                item { Part("Linked from · ${mentions.size}") }
                items(mentions.take(30)) { Line(shownName(it.path), plain(it.text)) { open(it.path) } }
            }
        }
    }
}

/** A line's words alone. */
fun plain(s: String): String = spans(s).joinToString("") { when (it) { is Span.Text -> it.text; is Span.Link -> it.text; is Span.Code -> it.text; is Span.Math -> it.tex; is Span.Tag -> it.text } }

/** The vaults: those this phone knows, those found in its folders, a server's. */
@Composable
fun VaultsScreen(known: List<Pair<String, String>>, found: List<Pair<String, String>>?, current: String?, mayRead: Boolean, use: (String) -> Unit, allow: () -> Unit, server: () -> Unit, back: (() -> Unit)?, sync: Sync? = null, syncNow: () -> Unit = {}, settings: (() -> Unit)? = null) = Column(Modifier.fillMaxSize()) {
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
        }
        if (known.isNotEmpty()) { item { Part("On this phone") }; items(known) { (name, path) -> Line(name, path, Icons.Vault, if (path == current) "Open" else "", 1) { use(path) } } }
        val others = found.orEmpty().filter { f -> known.none { it.second == f.second } }
        if (others.isNotEmpty()) { item { Part("Found in your folders") }; items(others) { (name, path) -> Line(name, path, Icons.Folder, "", 1) { use(path) } } }
        item { Part("Another one") }
        if (!mayRead) item { Column(Modifier.padding(horizontal = 20.dp, vertical = 8.dp)) {
            Text("Your vaults are ordinary folders. Android asks you to let Atlas read them.", style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
            Button(allow, Modifier.padding(top = 10.dp)) { Text("Allow access to folders") }
        } } else if (found == null) item { Quiet("Looking in your folders…") }
        else if (others.isEmpty() && known.isEmpty()) item { Quiet("No vault found in this phone's folders.") }
        item { OutlinedButton(server, Modifier.padding(horizontal = 20.dp, vertical = 8.dp)) { Text("Connect to a server") } }
    }
}
