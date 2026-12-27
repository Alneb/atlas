package org.atlas.phone

import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.RowScope
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.produceState
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import java.io.File
import java.net.HttpURLConnection
import java.net.URL
import java.security.MessageDigest
import java.time.LocalDate
import java.time.format.DateTimeFormatter
import java.util.Locale

/** The blocks a note keeps at its top on the desktop (a day's header, a paper, a catalogued thing), drawn by the phone
 *  itself from the note's own properties. */
val OWN_VIEWS = setOf("daily.header", "library.paper", "catalog.item")

private val DATED = Regex("""(\d{4}-\d{2}-\d{2})[^/]*\.md$""")
private fun dayOf(path: String): LocalDate? = DATED.matchAt(path, path.lastIndexOf('/') + 1)?.let { runCatching { LocalDate.parse(it.groupValues[1]) }.getOrNull() }

/** The logs before and after this one: those written, wherever its folder keeps them (a folder a month, a year). */
fun beside(path: String, files: Collection<String>): Pair<String?, String?> {
    val at = dayOf(path) ?: return null to null
    var root = path.substringBeforeLast('/', "")
    while (root.substringAfterLast('/').firstOrNull()?.isDigit() == true) root = root.substringBeforeLast('/', "")
    val logs = files.filter { root.isEmpty() || it.startsWith("$root/") }.mapNotNull { f -> dayOf(f)?.let { it to f } }
    return logs.filter { it.first < at }.maxByOrNull { it.first }?.second to logs.filter { it.first > at }.minByOrNull { it.first }?.second
}

/** A paper note's PDF: the one its `files` name, else the first in its folder. */
fun paperFile(path: String, properties: List<Pair<String, List<String>>>, files: Collection<String>): String? {
    val folder = path.substringBeforeLast('/', "").let { if (it.isEmpty()) "" else "$it/" }
    val here = files.filter { it.startsWith(folder) && !it.drop(folder.length).contains('/') && it.endsWith(".pdf", true) }
    val named = properties.firstOrNull { it.first == "files" }?.second.orEmpty().map { it.removePrefix("[[").removeSuffix("]]") }
    return named.firstNotNullOfOrNull { n -> here.firstOrNull { it.substringAfterLast('/') == n.substringAfterLast('/') } } ?: here.minOrNull()
}

/** A day's log is titled by its day. */
fun dayTitle(path: String): String = dayOf(path)?.format(DateTimeFormatter.ofPattern("EEEE d MMMM yyyy", Locale.ENGLISH)) ?: shownName(path)

/** A button of words alone, its words on the text's own margin. */
@Composable
private fun Tap(click: () -> Unit, content: @Composable RowScope.() -> Unit) = TextButton(click, contentPadding = PaddingValues(vertical = 8.dp), content = content)

@Composable
fun OwnView(type: String, path: String, note: Note) = when (type) {
    "daily.header" -> DayTurner(path)
    "library.paper" -> Paper(path, note.properties)
    else -> Catalogued(note.properties)
}

@Composable
private fun DayTurner(path: String) {
    val act = LocalNote.current
    val (before, after) = remember(path, act.files) { beside(path, act.files) }
    if (before == null && after == null) return
    @Composable fun to(log: String?, next: Boolean) = if (log == null) Box(Modifier) else Tap({ act.follow(log, true) }) {
        if (!next) Icon(Icons.Before, "The log before", Modifier.size(18.dp))
        Text(dayOf(log)!!.format(DateTimeFormatter.ofPattern("EEE d MMM", Locale.ENGLISH)), Modifier.padding(start = if (next) 0.dp else 4.dp, end = if (next) 4.dp else 0.dp))
        if (next) Icon(Icons.Next, "The log after", Modifier.size(18.dp))
    }
    Row(Modifier.fillMaxWidth(), Arrangement.SpaceBetween) { to(before, false); to(after, true) }
}

@Composable
private fun Paper(path: String, properties: List<Pair<String, List<String>>>) {
    val act = LocalNote.current
    fun of(k: String) = properties.firstOrNull { it.first == k }?.second.orEmpty()
    // "Eckstein, Martin" → "Eckstein"
    val who = of("authors").map { plain(it).substringBefore(',') }.let { if (it.size > 3) "${it[0]} et al." else it.joinToString(", ") }
    val where = listOf(plain(of("publicationTitle").joinToString()), of("year").joinToString()).filter { it.isNotEmpty() }.joinToString(", ")
    val pdf = remember(path, properties, act.files) { paperFile(path, properties, act.files) }
    Column(Modifier.padding(vertical = 6.dp)) {
        if (who.isNotEmpty()) Text(who, style = MaterialTheme.typography.bodyMedium)
        if (where.isNotEmpty()) Text(where, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
        if (pdf != null) OutlinedButton({ act.follow(pdf, true) }, Modifier.padding(top = 8.dp)) { Text("Read the paper") }
        else Text("Its PDF is not in the vault.", Modifier.padding(top = 6.dp), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
    }
}

/** What a catalogued thing says of itself, in the order it is read: who made it, how long, what kind, what you thought. */
fun facts(properties: List<Pair<String, List<String>>>): List<Pair<String, String>> {
    fun of(vararg keys: String) = keys.firstNotNullOfOrNull { k -> properties.firstOrNull { it.first == k }?.second }.orEmpty().joinToString(", ")
    return listOf(
        "By" to of("director", "authors", "author", "artists", "artist", "channel"), "Year" to of("year"), "Length" to of("duration", "pages"),
        "Kind" to of("genres", "genre"), "Status" to of("status"), "Your rating" to of("rating"),
    ).filter { it.second.isNotEmpty() }
}

@Composable
private fun Catalogued(properties: List<Pair<String, List<String>>>) {
    val act = LocalNote.current
    val cover = listOf("poster", "cover", "image").firstNotNullOfOrNull { k -> properties.firstOrNull { it.first == k }?.second?.firstOrNull() }
    val image by produceState<ImageBitmap?>(null, cover) {
        value = cover?.let { c -> withContext(Dispatchers.IO) { runCatching { (if (c.startsWith("https://")) act.cover(c) else act.picture(c.removePrefix("[[").removeSuffix("]]")))?.let(::smaller) }.getOrNull() } }
    }
    Row(Modifier.fillMaxWidth().padding(vertical = 8.dp)) {
        if (cover != null) {
            val shape = Modifier.padding(end = 16.dp).width(104.dp).clip(RoundedCornerShape(6.dp))
            image?.let { Image(it, null, shape, contentScale = ContentScale.FillWidth) } ?: Box(shape.height(150.dp).background(MaterialTheme.colorScheme.surfaceContainer))
        }
        Column(Modifier.weight(1f), Arrangement.spacedBy(5.dp)) {
            for ((k, v) in facts(properties)) Row(verticalAlignment = Alignment.Top) {
                Text(k, Modifier.width(82.dp), style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
                Words(v, style = MaterialTheme.typography.bodyMedium)
            }
        }
    }
}

/** A `.base` in a note: the view it names, else the first with the others a tap away; its first rows, then all. */
@Composable
fun Base(target: String) {
    val act = LocalNote.current
    val scheme = MaterialTheme.colorScheme
    val got by produceState<Result<List<BaseView>?>?>(null, target, act.files) { value = withContext(Dispatchers.IO) { runCatching { act.base(target) } } }
    val views = got?.getOrNull()
    val named = target.substringAfter('#', "")
    var at by rememberSaveable(target) { mutableStateOf(named) }
    var all by rememberSaveable(target) { mutableStateOf(false) }
    val view = views?.firstOrNull { it.name == at } ?: views?.firstOrNull()
    Column(Modifier.fillMaxWidth().padding(vertical = 8.dp)) {
        if (named.isEmpty() && views != null && views.size > 1) Row(Modifier.fillMaxWidth().horizontalScroll(rememberScrollState())) {
            for (v in views) Tap({ at = v.name; all = false }) { Text(v.name, Modifier.padding(end = 20.dp), color = if (v === view) scheme.primary else scheme.onSurfaceVariant) }
        }
        when {
            got == null -> Said("Reading…")
            view == null -> Said(got?.exceptionOrNull()?.message ?: "Not found: ${target.substringBefore('#')}")
            view.rows.isEmpty() -> Said("Nothing here yet.")
            else -> {
                val shown = if (all) view.rows else view.rows.take(FIRST)
                shown.forEachIndexed { i, r ->
                    if (r.group.isNotEmpty() && r.group != shown.getOrNull(i - 1)?.group) Text(r.group.replaceFirstChar { it.uppercase() }, Modifier.padding(top = 10.dp, bottom = 2.dp), style = MaterialTheme.typography.titleSmall, color = scheme.onSurfaceVariant)
                    Column(Modifier.fillMaxWidth().clickable { act.follow(r.path, true) }.padding(vertical = 8.dp)) {
                        Text(r.title, style = MaterialTheme.typography.bodyLarge, maxLines = 2, overflow = TextOverflow.Ellipsis)
                        if (r.detail.isNotEmpty()) Text(r.detail, style = MaterialTheme.typography.bodySmall, color = scheme.onSurfaceVariant, maxLines = 2, overflow = TextOverflow.Ellipsis)
                    }
                    HorizontalDivider(color = scheme.outlineVariant)
                }
                if (view.rows.size > FIRST) Tap({ all = !all }) { Text(if (all) "Show fewer" else "Show all ${view.rows.size}") }
            }
        }
    }
}
/** Rows shown before "Show all": the note goes on under it. */
private const val FIRST = 8

@Composable
private fun Said(what: String) = Text(what, Modifier.padding(vertical = 6.dp), style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)

private const val MOST = 6_000_000

/** A cover from the web, fetched once and kept in the app's cache; null when it cannot be. */
fun webPicture(dir: File, address: String): ByteArray? {
    val file = File(dir, MessageDigest.getInstance("SHA-256").digest(address.toByteArray()).take(16).joinToString("") { "%02x".format(it) })
    if (file.isFile) return file.readBytes()
    val c = URL(address).openConnection() as HttpURLConnection
    try {
        c.connectTimeout = 10_000; c.readTimeout = 15_000
        if (c.responseCode != 200 || c.contentType?.startsWith("image/") != true || c.contentLength > MOST) return null
        val out = java.io.ByteArrayOutputStream(); val part = ByteArray(16_384)
        c.inputStream.use { s -> while (true) { val n = s.read(part); if (n < 0) break; out.write(part, 0, n); if (out.size() > MOST) return null } }
        val bytes = out.toByteArray()
        dir.mkdirs(); File(file.path + ".new").let { it.writeBytes(bytes); it.renameTo(file) }
        return bytes
    } finally { c.disconnect() }
}
