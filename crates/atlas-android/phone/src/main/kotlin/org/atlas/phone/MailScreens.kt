package org.atlas.phone

import android.annotation.SuppressLint
import android.content.ContentValues
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.provider.MediaStore
import android.provider.OpenableColumns
import android.util.Base64
import android.view.ViewGroup
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.combinedClickable
import androidx.compose.foundation.gestures.detectHorizontalDragGestures
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.text.selection.SelectionContainer
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clipToBounds
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardCapitalization
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.dp
import androidx.compose.ui.viewinterop.AndroidView
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import java.time.LocalDateTime
import kotlin.math.abs
import kotlin.math.roundToInt

/** What can be done with a conversation, from the list and from its own page. */
class MailActs(val archive: (Long) -> Unit, val trash: (Long) -> Unit, val snooze: (Long, Long) -> Unit, val inbox: (Long) -> Unit, val spam: (Long) -> Unit, val read: (Long, Boolean) -> Unit, val star: (Long, Boolean) -> Unit, val note: (Long) -> Unit)

@OptIn(ExperimentalFoundationApi::class)
@Composable
fun MailScreen(box: MailBox, words: String, from: Loaded<MailList>, gone: Set<Long>, mail: Mail, now: LocalDateTime, acts: MailActs, back: () -> Unit, turn: (MailBox) -> Unit, search: (String) -> Unit, open: (MailRow) -> Unit, write: () -> Unit, more: () -> Unit, retry: () -> Unit) = Column(Modifier.fillMaxSize()) {
    var places by remember { mutableStateOf(false) }
    var looking by rememberSaveable { mutableStateOf(words.isNotEmpty()) }
    val scheme = MaterialTheme.colorScheme
    Bar(if (looking) "Search the mail" else box.shown, back) {
        IconButton({ looking = !looking; if (!looking) search("") }) { Icon(if (looking) Icons.Close else Icons.Search, if (looking) "Close the search" else "Search the mail") }
        IconButton(write) { Icon(Icons.Edit, "Write a mail") }
        Box { IconButton({ places = true }) { Icon(Icons.More, "Inbox, sent, drafts") }
            DropdownMenu(places, { places = false }) { for (b in MailBox.entries) DropdownMenuItem({ Text(b.shown, fontWeight = if (b == box) FontWeight.Bold else null) }, { places = false; looking = false; search(""); turn(b) }) } }
    }
    if (looking) OutlinedTextField(words, search, Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 4.dp), placeholder = { Text("Words, from:ana, has:attachment") }, singleLine = true)
    val seen = from.value
    if (!seen?.trouble.isNullOrEmpty()) Quiet(seen!!.trouble)
    LazyScreen(from, retry) { l ->
        val rows = l.rows.filter { it.thread !in gone }
        if (rows.isEmpty() && l.trouble.isEmpty()) item { Quiet(if (words.isNotBlank()) "Nothing found." else if (box == MailBox.INBOX) "The inbox is empty." else "Nothing here.") }
        items(rows, { it.thread }) { r -> MailLine(r, l.own, mail.short(r.date, now), box, mail, now, acts) { open(r) }; HorizontalDivider(Modifier.padding(start = 20.dp), color = scheme.outlineVariant) }
        if (l.total > l.rows.size) item { TextButton(more, Modifier.padding(horizontal = 8.dp)) { Text("Show more") } }
    }
}

/** A conversation. Pushed to the right it is archived, to the left it goes to the trash; held, the rest. */
@OptIn(ExperimentalFoundationApi::class)
@Composable
private fun MailLine(r: MailRow, own: Set<String>, date: String, box: MailBox, mail: Mail, now: LocalDateTime, acts: MailActs, open: () -> Unit) {
    val scheme = MaterialTheme.colorScheme
    var menu by remember { mutableStateOf(false) }
    var pushed by remember { mutableFloatStateOf(0f) }
    val pushes = box == MailBox.INBOX || box == MailBox.STARRED
    Box(Modifier.fillMaxWidth().background(scheme.surfaceContainerHigh)) {
        if (pushed != 0f) Text(if (pushed > 0) "Archive" else "Trash", Modifier.align(if (pushed > 0) Alignment.CenterStart else Alignment.CenterEnd).padding(horizontal = 20.dp), style = MaterialTheme.typography.titleSmall)
        Row(Modifier.offset { IntOffset(pushed.roundToInt(), 0) }.fillMaxWidth().background(scheme.surface)
            .then(if (!pushes) Modifier else Modifier.pointerInput(r.thread) { detectHorizontalDragGestures(onDragCancel = { pushed = 0f }, onDragEnd = { val by = pushed; pushed = 0f; if (abs(by) > size.width / 3) if (by > 0) acts.archive(r.id) else acts.trash(r.id) }) { c, d -> c.consume(); pushed += d } })
            .combinedClickable(onLongClick = { menu = true }, onClick = open).padding(start = 6.dp, end = 20.dp, top = 10.dp, bottom = 10.dp)) {
            Box(Modifier.padding(top = 8.dp, end = 6.dp).size(8.dp).then(if (r.unread) Modifier.background(scheme.primary, CircleShape) else Modifier))
            Column(Modifier.weight(1f)) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(senders(r.from, own) + if (r.count > 1) "  ${r.count}" else "", Modifier.weight(1f), style = MaterialTheme.typography.bodyLarge, fontWeight = if (r.unread) FontWeight.Bold else FontWeight.Normal, maxLines = 1, overflow = TextOverflow.Ellipsis)
                    if (r.files) Icon(Icons.File, "Has files", Modifier.padding(start = 8.dp).size(15.dp), scheme.onSurfaceVariant)
                    if (r.starred) Icon(Icons.Star, "Starred", Modifier.padding(start = 6.dp).size(16.dp), scheme.primary)
                    Text(date, Modifier.padding(start = 10.dp), style = MaterialTheme.typography.bodySmall, color = scheme.onSurfaceVariant)
                }
                Text(r.subject.ifEmpty { "(no subject)" }, style = MaterialTheme.typography.bodyMedium, fontWeight = if (r.unread) FontWeight.SemiBold else null, maxLines = 1, overflow = TextOverflow.Ellipsis)
                if (r.snippet.isNotEmpty()) Text(r.snippet, style = MaterialTheme.typography.bodySmall, color = scheme.onSurfaceVariant, maxLines = 1, overflow = TextOverflow.Ellipsis)
            }
        }
        Box(Modifier.align(Alignment.BottomEnd).padding(end = 20.dp)) { MailMenu(menu, { menu = false }, r.id, r.unread, r.starred, r.role, mail, now, acts) }
    }
}

@Composable
private fun MailMenu(on: Boolean, close: () -> Unit, id: Long, unread: Boolean, starred: Boolean, role: String, mail: Mail, now: LocalDateTime, acts: MailActs, whole: Boolean = true) {
    var later by remember(on) { mutableStateOf(false) }
    DropdownMenu(on, close) {
        @Composable fun item(words: String, act: () -> Unit) = DropdownMenuItem({ Text(words) }, { close(); act() })
        if (later) for ((w, t) in mail.laters(now)) item(w) { acts.snooze(id, t) }
        else {
            if (role in setOf("archive", "trash", "junk", "snoozed", "unimportant")) item("Move to the inbox") { acts.inbox(id) }
            else if (whole) { item("Archive") { acts.archive(id) }; item("Trash") { acts.trash(id) } }
            if (role == "inbox") DropdownMenuItem({ Text("Snooze") }, { later = true })
            item(if (unread) "Mark as read" else "Mark as unread") { acts.read(id, unread) }
            item(if (starred) "Take the star off" else "Star") { acts.star(id, !starred) }
            item("Save as a note") { acts.note(id) }
            if (role != "junk" && role != "sent" && role != "drafts") item("It is spam") { acts.spam(id) }
        }
    }
}

/** A conversation, its last message open. */
@OptIn(ExperimentalLayoutApi::class)
@Composable
fun TalkScreen(row: MailRow, from: Loaded<Talk>, mail: Mail, now: LocalDateTime, acts: MailActs, back: () -> Unit, reply: (Long, String) -> Unit, file: (MailFile) -> Unit, answer: (Long, String) -> Unit, link: (String) -> Unit, draft: (Long) -> Unit, retry: () -> Unit) = Column(Modifier.fillMaxSize()) {
    var menu by remember { mutableStateOf(false) }
    val scheme = MaterialTheme.colorScheme
    Bar(row.subject.ifEmpty { "(no subject)" }, back) {
        if (row.role !in setOf("archive", "trash", "junk")) { IconButton({ acts.archive(row.id) }) { Icon(Icons.Archive, "Archive") }; IconButton({ acts.trash(row.id) }) { Icon(Icons.Trash, "Trash") } }
        Box { IconButton({ menu = true }) { Icon(Icons.More, "More") }; MailMenu(menu, { menu = false }, row.id, false, row.starred, row.role, mail, now, acts, false) }
    }
    val talk = from.value
    if (from.error != null) Row(Modifier.fillMaxWidth().padding(start = 20.dp, end = 8.dp), verticalAlignment = Alignment.CenterVertically) { Text(from.error, Modifier.weight(1f), color = scheme.error, style = MaterialTheme.typography.bodyMedium); TextButton(retry) { Text("Try again") } }
    if (talk == null) { if (from.error == null) Quiet("Reading…"); return@Column }
    var open by remember(talk.thread) { mutableStateOf(setOfNotNull(talk.messages.lastOrNull()?.id) + talk.messages.filter { !it.seen }.map { it.id }) }
    Column(Modifier.weight(1f).verticalScroll(rememberScrollState())) {
        for (m in talk.messages) { MessageView(m, m.id in open, mail, { open = if (m.id in open) open - m.id else open + m.id }, file, answer, link, draft); HorizontalDivider(color = scheme.outlineVariant) }
    }
    val last = talk.messages.lastOrNull { !it.draft } ?: return@Column
    HorizontalDivider(color = scheme.outlineVariant)
    Row(Modifier.fillMaxWidth().padding(horizontal = 8.dp)) {
        TextButton({ reply(last.id, "reply") }) { Text("Reply") }
        if (last.to.size + last.cc.size > 1) TextButton({ reply(last.id, "all") }) { Text("Reply to all") }
        TextButton({ reply(last.id, "forward") }) { Text("Forward") }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun MessageView(m: Message, whole: Boolean, mail: Mail, turn: () -> Unit, file: (MailFile) -> Unit, answer: (Long, String) -> Unit, link: (String) -> Unit, draft: (Long) -> Unit) {
    val scheme = MaterialTheme.colorScheme
    var all by remember { mutableStateOf(false) }
    var pictures by remember { mutableStateOf(false) }
    Column(Modifier.fillMaxWidth()) {
        Column(Modifier.fillMaxWidth().clickable(onClick = turn).padding(horizontal = 20.dp, vertical = 10.dp)) {
            Row(verticalAlignment = Alignment.CenterVertically) { Text(m.from?.shown ?: "(no sender)", Modifier.weight(1f), style = MaterialTheme.typography.titleSmall, maxLines = 1, overflow = TextOverflow.Ellipsis); Text(mail.long(m.date), style = MaterialTheme.typography.bodySmall, color = scheme.onSurfaceVariant) }
            if (!whole) Text(m.snippet, style = MaterialTheme.typography.bodySmall, color = scheme.onSurfaceVariant, maxLines = 1, overflow = TextOverflow.Ellipsis)
            else Text(listOfNotNull(m.from?.addr, "to " + (m.to + m.cc).joinToString(", ") { it.shown }).joinToString("  "), style = MaterialTheme.typography.bodySmall, color = scheme.onSurfaceVariant, maxLines = 3, overflow = TextOverflow.Ellipsis)
        }
        if (!whole) return@Column
        if (m.draft) TextButton({ draft(m.id) }, Modifier.padding(start = 8.dp)) { Text("Go on writing this draft") }
        if (m.wrong.isNotEmpty()) Quiet(m.wrong)
        m.invite?.let { i -> Column(Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 6.dp).ground(RoundedCornerShape(12.dp)).padding(14.dp)) {
            Text(i.title.ifEmpty { "Invitation" }, style = MaterialTheme.typography.titleMedium)
            Text(listOf(i.time, i.place).filter { it.isNotEmpty() }.joinToString(" · "), style = MaterialTheme.typography.bodyMedium)
            if (i.asks) FlowRow { for ((how, says) in listOf("ACCEPTED" to "Going", "TENTATIVE" to "Maybe", "DECLINED" to "Not going")) TextButton({ answer(m.id, how) }, enabled = i.answer != how) { Text(if (i.answer == how) "✓ $says" else says) } }
        } }
        if (m.remote > 0 && !pictures) Row(Modifier.fillMaxWidth().padding(start = 20.dp, end = 8.dp), verticalAlignment = Alignment.CenterVertically) {
            Text("Pictures from outside are not loaded: they can tell the sender you read it.", Modifier.weight(1f), style = MaterialTheme.typography.bodySmall, color = scheme.onSurfaceVariant); TextButton({ pictures = true }) { Text("Show") }
        }
        if (m.plain != null) {
            val (own, old) = remember(m.plain) { quoted(m.plain) }
            SelectionContainer { Text(if (all && old.isNotEmpty()) "$own\n\n$old" else own, Modifier.fillMaxWidth().padding(horizontal = 20.dp, vertical = 8.dp), style = MaterialTheme.typography.bodyLarge) }
            if (old.isNotEmpty() && !all) TextButton({ all = true }, Modifier.padding(start = 8.dp)) { Text("Show what it answers") }
        } else if (m.html.isNotEmpty()) MailPage(m.html, pictures, link)
        for (f in m.files) Line(f.name, sizeOf(f.size), Icons.File, lines = 1) { file(f) }
    }
}

/** A message in HTML, as tall as it is. No script runs in it, it can read nothing here, and a link opens outside. */
@SuppressLint("ClickableViewAccessibility")
@Composable
private fun MailPage(html: String, pictures: Boolean, link: (String) -> Unit) {
    val eink = LocalEInk.current
    val page = remember(html, pictures, eink) { mailPage(html, pictures, eink) }
    // the page knows nothing of how large this app draws: the phone's own text size, and e-ink's
    val zoom = (LocalDensity.current.run { density * fontScale } / LocalContext.current.resources.displayMetrics.density * 100).roundToInt()
    AndroidView({ c ->
        WebView(c).apply {
            layoutParams = ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT)
            settings.apply { javaScriptEnabled = false; allowFileAccess = false; allowContentAccess = false; blockNetworkLoads = true; loadWithOverviewMode = true; useWideViewPort = true; builtInZoomControls = true; displayZoomControls = false }
            isVerticalScrollBarEnabled = false
            webViewClient = object : WebViewClient() { override fun shouldOverrideUrlLoading(v: WebView, r: WebResourceRequest): Boolean { if (r.hasGesture()) link(r.url.toString()); return true } }
        }
    }, Modifier.fillMaxWidth().padding(horizontal = 12.dp, vertical = 8.dp).heightIn(min = 40.dp).clipToBounds(), onRelease = { it.destroy() }) { v ->
        v.settings.textZoom = zoom
        if (v.tag != page) { v.tag = page; v.settings.blockNetworkLoads = !pictures; v.loadDataWithBaseURL(null, page, "text/html", "utf-8", null) }
    }
}

/** Writing a mail. Leaving it keeps what was written as a draft on the mail server; `sent` says what went wrong, or null. */
@Composable
fun LetterScreen(first: Letter, from: List<Identity>, suggest: suspend (String) -> List<Person>, attach: suspend (Uri) -> Result<MailFile>, changed: (Letter) -> Unit, leave: (Letter) -> Unit, discard: (Letter) -> Unit, send: suspend (Letter) -> String?) = Column(Modifier.fillMaxSize().imePadding()) {
    var l by remember { mutableStateOf(first) }
    fun set(n: Letter) { l = n; changed(n) }
    var more by remember { mutableStateOf(first.cc.isNotBlank() || first.bcc.isNotBlank()) }
    var busy by remember { mutableStateOf(false) }
    var wrong by remember { mutableStateOf("") }
    var who by remember { mutableStateOf(false) }
    val work = rememberCoroutineScope()
    val scheme = MaterialTheme.colorScheme
    BackHandler(!busy) { leave(l) }
    val choose = rememberLauncherForActivityResult(ActivityResultContracts.GetMultipleContents()) { all -> work.launch { for (u in all) attach(u).fold({ set(l.copy(files = l.files + it)) }) { wrong = said(it) } } }
    Bar(if (l.replyTo != null) "Answer" else if (l.forward != null) "Forward" else "New mail", { leave(l) }) {
        IconButton({ choose.launch("*/*") }, enabled = !busy) { Icon(Icons.Clip, "Attach a file") }
        if (!l.empty || l.draft != null) IconButton({ discard(l) }, enabled = !busy) { Icon(Icons.Trash, "Throw it away") }
        TextButton({ wrong = l.wrong().orEmpty(); if (wrong.isEmpty()) { busy = true; work.launch { wrong = send(l).orEmpty(); busy = false } } }, enabled = !busy) { Text(if (busy) "Sending…" else "Send") }
    }
    if (wrong.isNotEmpty()) Text(wrong, Modifier.padding(horizontal = 20.dp, vertical = 6.dp), color = scheme.error, style = MaterialTheme.typography.bodyMedium)
    Column(Modifier.weight(1f).verticalScroll(rememberScrollState()).padding(horizontal = 16.dp), Arrangement.spacedBy(8.dp)) {
        if (from.size > 1) Box {
            val at = from.firstOrNull { it.account == l.account && it.from == l.from } ?: from.first()
            Text("From ${at.shown}", Modifier.fillMaxWidth().clickable { who = true }.padding(horizontal = 4.dp, vertical = 10.dp), style = MaterialTheme.typography.bodyMedium, color = scheme.onSurfaceVariant)
            DropdownMenu(who, { who = false }) { for (i in from) DropdownMenuItem({ Text(i.shown) }, { who = false; set(l.copy(account = i.account, from = i.from)) }) }
        }
        Addresses("To", l.to, suggest) { set(l.copy(to = it)) }
        if (more) { Addresses("Cc", l.cc, suggest) { set(l.copy(cc = it)) }; Addresses("Bcc", l.bcc, suggest) { set(l.copy(bcc = it)) } }
        else TextButton({ more = true }) { Text("Cc, Bcc") }
        OutlinedTextField(l.subject, { set(l.copy(subject = it)) }, Modifier.fillMaxWidth(), label = { Text("Subject") }, singleLine = true, keyboardOptions = KeyboardOptions(capitalization = KeyboardCapitalization.Sentences))
        for (f in l.files) Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) { Text("${f.name}  ${sizeOf(f.size)}", Modifier.weight(1f), style = MaterialTheme.typography.bodyMedium, maxLines = 1, overflow = TextOverflow.Ellipsis); IconButton({ set(l.copy(files = l.files - f)) }) { Icon(Icons.Close, "Take ${f.name} off") } }
        OutlinedTextField(l.body, { set(l.copy(body = it)) }, Modifier.fillMaxWidth().heightIn(min = 220.dp), label = { Text("Message") }, keyboardOptions = KeyboardOptions(capitalization = KeyboardCapitalization.Sentences))
        if (l.quote.isNotBlank()) { Text("Under it goes what you answer:", style = MaterialTheme.typography.bodySmall, color = scheme.onSurfaceVariant); Text(l.quote, Modifier.padding(bottom = 20.dp), style = MaterialTheme.typography.bodySmall, color = scheme.onSurfaceVariant, maxLines = 12, overflow = TextOverflow.Ellipsis) }
    }
}

/** A field of addresses; people the mail knows are offered for the one being typed. */
@Composable
private fun Addresses(name: String, value: String, suggest: suspend (String) -> List<Person>, set: (String) -> Unit) {
    var known by remember { mutableStateOf<List<Person>>(emptyList()) }
    var typed by remember { mutableStateOf(false) }
    val last = value.substringAfterLast(',').trim()
    LaunchedEffect(last, typed) { known = if (!typed || last.length < 2 || last.endsWith(">")) emptyList() else { delay(200); suggest(last) } }
    Column {
        OutlinedTextField(value, { typed = true; set(it) }, Modifier.fillMaxWidth(), label = { Text(name) }, keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Email))
        for (p in known) Line(p.shown, p.addr, lines = 1) {
            // a comma in a name would make two people of it
            val whole = if (p.name.any { it in ",;<>\"" }) "\"${p.name.replace("\"", "")}\" <${p.addr}>" else p.whole
            typed = false; known = emptyList(); set((value.substringBeforeLast(',', "").trim().let { if (it.isEmpty()) "" else "$it, " }) + "$whole, ")
        }
    }
}

/** A file chosen on the phone, for a mail: servers take about 25 MB, and it is a third larger on its way. */
fun chosenFile(c: Context, u: Uri): MailFile {
    var name = u.lastPathSegment?.substringAfterLast('/') ?: "file"
    c.contentResolver.query(u, arrayOf(OpenableColumns.DISPLAY_NAME), null, null, null)?.use { if (it.moveToFirst() && !it.isNull(0)) name = it.getString(0) }
    val limit = 18 * 1024 * 1024
    val bytes = c.contentResolver.openInputStream(u)?.use { s -> val o = java.io.ByteArrayOutputStream(); val b = ByteArray(65536); while (true) { val n = s.read(b); if (n < 0) break; o.write(b, 0, n); if (o.size() > limit) error("$name is too large for a mail: put it in the vault and send a link.") }; o.toByteArray() } ?: error("$name could not be read.")
    return MailFile(name, c.contentResolver.getType(u) ?: "application/octet-stream", bytes.size.toLong(), data = Base64.encodeToString(bytes, Base64.NO_WRAP))
}

/** A file of a mail, put among the phone's downloads and opened there by whatever opens such files. */
fun openDownload(c: Context, f: MailFile, bytes: ByteArray): Boolean {
    if (android.os.Build.VERSION.SDK_INT < 29) error("This needs Android 10.")
    val at = c.contentResolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, ContentValues().apply { put(MediaStore.MediaColumns.DISPLAY_NAME, f.name); if (f.mime.isNotEmpty()) put(MediaStore.MediaColumns.MIME_TYPE, f.mime) }) ?: error("Android would not keep the file.")
    try { c.contentResolver.openOutputStream(at)!!.use { it.write(bytes) } } catch (e: Exception) { c.contentResolver.delete(at, null, null); throw e }
    return runCatching { c.startActivity(Intent(Intent.ACTION_VIEW).setDataAndType(at, f.mime.ifEmpty { null }).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_ACTIVITY_NEW_TASK)) }.isSuccess
}
