package org.atlas.phone

import android.util.LruCache
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.produceState
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

/** The pictures of a library: `get` reads one off the main thread, null when there is none. Kept while the app is open. */
class Covers(private val get: (Held) -> ByteArray?) {
    private val kept = LruCache<String, Any>(160)
    fun now(t: Held) = kept.get(t.path + t.cover) as? ImageBitmap
    fun none(t: Held) = kept.get(t.path + t.cover) == Unit
    fun read(t: Held): ImageBitmap? = runCatching { get(t)?.let(::smaller) }.fold({ kept.put(t.path + t.cover, it ?: Unit); it }) { null } // one that failed is asked again another time
}

/** A cover, else its title's place held by a plain tile that says what it is. */
@Composable
private fun Cover(t: Held, covers: Covers, modifier: Modifier) {
    val image by produceState(covers.now(t), t.path, t.cover) { if (value == null && !covers.none(t)) value = withContext(Dispatchers.IO) { covers.read(t) } }
    val shape = RoundedCornerShape(6.dp)
    val at = image
    if (at != null) Image(at, null, modifier.clip(shape).then(if (LocalEInk.current) Modifier.border(1.dp, MaterialTheme.colorScheme.outline, shape) else Modifier), contentScale = ContentScale.Crop)
    else Box(modifier.clip(shape).ground(shape).padding(8.dp), Alignment.Center) { Text(t.title, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant, maxLines = 4, overflow = TextOverflow.Ellipsis, textAlign = androidx.compose.ui.text.style.TextAlign.Center) }
}

@Composable
private fun Chip(words: String, on: Boolean, tap: () -> Unit) {
    val scheme = MaterialTheme.colorScheme
    val shape = RoundedCornerShape(18.dp)
    Box(Modifier.padding(end = 8.dp, top = 4.dp, bottom = 4.dp).clip(shape).then(if (on) Modifier.background(scheme.primary) else Modifier.ground(shape)).clickable(role = Role.Button, onClick = tap).heightIn(min = 36.dp).padding(horizontal = 14.dp), Alignment.Center) {
        Text(words, style = MaterialTheme.typography.bodyMedium, color = if (on) scheme.onPrimary else scheme.onSurface)
    }
}

/** Every library of the vault in one place: what is begun, what to take next and why, then all of it by its cover. */
@Composable
fun LibraryScreen(from: Loaded<Shelves>, covers: Covers, open: (Held) -> Unit, find: suspend (String) -> Result<List<Match>>, add: suspend (String, Match?) -> String?, page: () -> Unit, back: () -> Unit, retry: () -> Unit) = Column(Modifier.fillMaxSize()) {
    var library by rememberSaveable { mutableStateOf("") }
    var shelf by rememberSaveable { mutableStateOf("") }
    var words by rememberSaveable { mutableStateOf("") }
    var order by rememberSaveable { mutableStateOf(Order.ADDED) }
    var sorts by remember { mutableStateOf(false) }
    var adding by rememberSaveable { mutableStateOf(false) }
    Bar("Library", back) {
        IconButton({ adding = true }) { Icon(Icons.Plus, "Add") }
        Box {
            IconButton({ sorts = true }) { Icon(Icons.More, "Order") }
            DropdownMenu(sorts, { sorts = false }) {
                for (o in Order.entries) DropdownMenuItem({ Text(o.says, fontWeight = if (o == order) FontWeight.Bold else null) }, { sorts = false; order = o })
                DropdownMenuItem({ Text("The whole Library page") }, { sorts = false; page() })
            }
        }
    }
    val all = from.value
    val shown = remember(all, library, shelf, words, order) { all?.let { pick(it.things, library, shelf, words, order) }.orEmpty() }
    val going = remember(all) { begun(all?.things.orEmpty()) }
    val next = remember(all) { next(all?.things.orEmpty()) }
    BoxWithConstraints(Modifier.fillMaxSize()) {
        val columns = (maxWidth / 120.dp).toInt().coerceIn(3, 7)
        LazyScreen(from, retry) { got ->
            if (got.things.isEmpty()) { item { Quiet("Nothing here yet. Add a film, a book or a link with +, and its note comes with its cover and details.") }; return@LazyScreen }
            item("find") { OutlinedTextField(words, { words = it }, Modifier.fillMaxWidth().padding(horizontal = 16.dp), placeholder = { Text("Search ${if (library.isEmpty()) "the library" else library.lowercase()}") }, leadingIcon = { Icon(Icons.Search, null) },
                trailingIcon = if (words.isEmpty()) null else ({ IconButton({ words = "" }) { Icon(Icons.Close, "Clear") } }), singleLine = true) }
            if (got.libraries.size > 1) item("libraries") { Row(Modifier.fillMaxWidth().padding(top = 6.dp).horizontalScroll(rememberScrollState()).padding(horizontal = 16.dp)) {
                Chip("All", library.isEmpty()) { library = ""; shelf = "" }
                for (l in got.libraries) Chip(l, library == l) { library = l; shelf = "" }
            } }
            val here = got.things.filter { library.isEmpty() || it.library == library }
            if (library.isNotEmpty() || got.libraries.size == 1) {
                val names = got.sorts.values.filter { s -> here.any { it.kind == s.name } }.flatMap { it.shelves }.distinct().filter { s -> here.any { it.shelf == s } }
                if (names.size > 1) item("shelves") { Row(Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(horizontal = 16.dp)) { for (s in names) Chip("${human(s)} ${here.count { it.shelf == s }}", shelf == s) { shelf = if (shelf == s) "" else s } } }
            }
            if (library.isEmpty() && words.isBlank() && shelf.isEmpty()) {
                if (going.isNotEmpty()) { item("begun") { Part("Go on with") }; item("begun row") { Row(Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(horizontal = 16.dp), Arrangement.spacedBy(12.dp)) { for (t in going) Tile(t, covers, Modifier.width(108.dp), open) } } }
                if (next.isNotEmpty()) { item("next") { Part("What next") }; items(next, { "next ${it.thing.path}" }) { n ->
                    Row(Modifier.fillMaxWidth().clickable { open(n.thing) }.padding(horizontal = 20.dp, vertical = 6.dp), verticalAlignment = Alignment.CenterVertically) {
                        Cover(n.thing, covers, Modifier.width(44.dp).aspectRatio(2 / 3f))
                        Column(Modifier.weight(1f).padding(start = 14.dp)) {
                            Text(n.thing.title, style = MaterialTheme.typography.bodyLarge, maxLines = 1, overflow = TextOverflow.Ellipsis)
                            Text(n.why.ifEmpty { n.thing.under }, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant, maxLines = 2, overflow = TextOverflow.Ellipsis)
                        }
                    }
                } }
                item("all") { Part("Everything · ${got.things.size}") }
            } else item("count") { Quiet(if (shown.isEmpty()) "Nothing found." else if (shown.size == 1) "1 thing" else "${shown.size} things") }
            items(shown.chunked(columns), { "row ${it.first().path}" }) { row ->
                Row(Modifier.fillMaxWidth().padding(start = 16.dp, end = 16.dp, bottom = 14.dp), Arrangement.spacedBy(12.dp)) { for (t in row) Tile(t, covers, Modifier.weight(1f), open); repeat(columns - row.size) { Spacer(Modifier.weight(1f)) } }
            }
        }
    }
    if (adding) AddThing(find, add) { adding = false }
}

@Composable
private fun Tile(t: Held, covers: Covers, modifier: Modifier, open: (Held) -> Unit) = Column(modifier.clickable { open(t) }) {
    Cover(t, covers, Modifier.fillMaxWidth().aspectRatio(2 / 3f))
    if (t.progress > 0) Box(Modifier.padding(top = 3.dp).fillMaxWidth(t.progress.toFloat()).height(3.dp).background(MaterialTheme.colorScheme.primary))
    Text(t.title, Modifier.padding(top = 5.dp), style = MaterialTheme.typography.bodySmall, fontWeight = FontWeight.Medium, maxLines = 2, overflow = TextOverflow.Ellipsis)
    val under = listOf(if (t.rating > 0) "★ ${said(t.rating)}" else "", if (t.year > 0) t.year.toString() else "").filter { it.isNotEmpty() }.joinToString(" · ")
    if (under.isNotEmpty()) Text(under, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant, maxLines = 1)
}
private fun said(n: Double) = (Math.round(n * 10) / 10.0).let { if (it % 1.0 == 0.0) it.toInt().toString() else it.toString() }

/** A link, an ISBN or a title; words that several things match are chosen from first. */
@Composable
private fun AddThing(find: suspend (String) -> Result<List<Match>>, add: suspend (String, Match?) -> String?, close: () -> Unit) {
    var text by rememberSaveable { mutableStateOf("") }
    var found by remember { mutableStateOf<List<Match>?>(null) }
    var busy by remember { mutableStateOf("") }
    var wrong by remember { mutableStateOf("") }
    val work = rememberCoroutineScope()
    fun put(m: Match?) { busy = "Adding…"; work.launch { val why = add(text.trim(), m); busy = ""; if (why == null) close() else wrong = why } }
    fun look() { if (text.isBlank() || busy.isNotEmpty()) return; wrong = ""; busy = "Looking it up…"; work.launch { find(text.trim()).fold({ busy = ""; if (it.size > 1) found = it else put(it.firstOrNull()) }) { busy = ""; wrong = said(it) } } }
    AlertDialog({ if (busy.isEmpty()) close() }, { if (found == null) TextButton(::look, enabled = text.isNotBlank() && busy.isEmpty()) { Text("Add") } }, dismissButton = { TextButton(close) { Text("Cancel") } }, title = { Text(if (found == null) "Add to the library" else "Which one?") }, text = {
        Column {
            val all = found
            if (all == null) OutlinedTextField(text, { text = it; wrong = "" }, Modifier.fillMaxWidth(), placeholder = { Text("A link, an ISBN or a title") }, singleLine = true, keyboardOptions = KeyboardOptions(imeAction = ImeAction.Done), keyboardActions = KeyboardActions { look() })
            else androidx.compose.foundation.lazy.LazyColumn(Modifier.heightIn(max = 380.dp)) { items(all) { m -> Column(Modifier.fillMaxWidth().clickable(enabled = busy.isEmpty()) { put(m) }.padding(vertical = 10.dp)) { Text(m.label, style = MaterialTheme.typography.bodyLarge); Text(human(m.kind), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant) } } }
            if (busy.isNotEmpty()) Text(busy, Modifier.padding(top = 10.dp), style = MaterialTheme.typography.bodyMedium)
            if (wrong.isNotEmpty()) Text(wrong, Modifier.padding(top = 10.dp), style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.error)
        }
    })
}

class ThingActs(val rate: (Held, Double) -> Unit, val shelve: (Held, String) -> Unit, val refresh: (Held) -> Unit, val note: (Held) -> Unit, val outside: (String) -> Unit)

/** One thing: its cover, where it stands, what the person thinks of it, then what is known. */
@OptIn(ExperimentalLayoutApi::class)
@Composable
fun ThingScreen(t: Held, sort: Sort?, about: Loaded<About>, covers: Covers, acts: ThingActs, back: () -> Unit, retry: () -> Unit) = Column(Modifier.fillMaxSize()) {
    val scheme = MaterialTheme.colorScheme
    var more by remember { mutableStateOf(false) }
    Bar(sort?.title ?: t.library, back) {
        Box { IconButton({ more = true }) { Icon(Icons.More, "More") }; DropdownMenu(more, { more = false }) { DropdownMenuItem({ Text("Look its details up again") }, { more = false; acts.refresh(t) }) } }
    }
    LazyScreen(about, retry) { a ->
        item {
            Row(Modifier.fillMaxWidth().padding(horizontal = 20.dp, vertical = 8.dp)) {
                Cover(t, covers, Modifier.width(if (LocalEInk.current) 170.dp else 124.dp).aspectRatio(2 / 3f))
                Column(Modifier.weight(1f).padding(start = 18.dp)) {
                    Text(t.title, style = MaterialTheme.typography.titleLarge)
                    if (t.under.isNotEmpty()) Text(t.under, Modifier.padding(top = 4.dp), style = MaterialTheme.typography.bodyMedium, color = scheme.onSurfaceVariant)
                    if (sort != null) Rating(t.rating) { acts.rate(t, it) }
                    OutlinedButton({ acts.note(t) }, Modifier.padding(top = 6.dp)) { Text("Open its note") }
                }
            }
        }
        if (sort != null && sort.shelf.isNotEmpty() && sort.shelves.isNotEmpty()) item { FlowRow(Modifier.padding(horizontal = 20.dp, vertical = 4.dp)) { for (s in sort.shelves) Chip(human(s), s == t.shelf) { if (s != t.shelf) acts.shelve(t, s) } } }
        if (a.review.isNotEmpty()) { item { Part("What you wrote") }; item { Text(a.review, Modifier.padding(horizontal = 20.dp), style = MaterialTheme.typography.bodyLarge) } }
        if (a.about.isNotEmpty()) { item { Part("About") }; item { Text(a.about, Modifier.padding(horizontal = 20.dp), style = MaterialTheme.typography.bodyLarge) } }
        if (a.facts.isNotEmpty()) { item { Part("Details") }; items(a.facts) { (k, v) -> Row(Modifier.fillMaxWidth().padding(horizontal = 20.dp, vertical = 4.dp)) { Text(k, Modifier.width(118.dp), style = MaterialTheme.typography.bodyMedium, color = scheme.onSurfaceVariant); Text(v, Modifier.weight(1f), style = MaterialTheme.typography.bodyMedium) } } }
        if (a.links.isNotEmpty()) { item { Part("Elsewhere") }; item { FlowRow(Modifier.padding(horizontal = 12.dp)) { for ((name, to) in a.links) TextButton({ acts.outside(to) }) { Text(name) } } } }
    }
}

/** Five stars to touch; the one it already has takes the rating away. A half is shown as the note has it. */
@Composable
private fun Rating(now: Double, set: (Double) -> Unit) = Row(Modifier.padding(top = 6.dp), verticalAlignment = Alignment.CenterVertically) {
    val scheme = MaterialTheme.colorScheme
    for (n in 1..5) Box(Modifier.size(width = 34.dp, height = 44.dp).clip(CircleShape).clickable(role = Role.Button) { set(if (now == n.toDouble()) 0.0 else n.toDouble()) }.semantics { contentDescription = "$n of 5" }, Alignment.Center) {
        Text(if (now >= n - 0.25) "★" else "☆", style = MaterialTheme.typography.titleLarge, color = if (now >= n - 0.25) scheme.primary else scheme.onSurfaceVariant)
    }
    if (now > 0 && now % 1.0 != 0.0) Text(said(now), Modifier.padding(start = 6.dp), style = MaterialTheme.typography.bodySmall, color = scheme.onSurfaceVariant)
}
