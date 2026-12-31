package org.atlas.phone

import android.os.SystemClock
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.EnterTransition
import androidx.compose.animation.ExitTransition
import androidx.compose.animation.core.MutableTransitionState
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.slideOutVertically
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawing
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.selection.toggleable
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.Button
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalSoftwareKeyboardController
import androidx.compose.ui.platform.LocalWindowInfo
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardCapitalization
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.delay
import java.time.LocalDate
import java.time.format.DateTimeFormatter
import java.util.Locale

/** The capture box: a small sheet over the app one was in, the keyboard up, what was on screen already in it. */

/** The whole window: the app dimmed, the sheet above the keyboard. A tap outside closes it, what was written kept; not a
 *  finger still leaving the volume keys, nor a slip just past the sheet's edge. */
@Composable
fun CaptureFrame(s: CaptureState) {
    val shown = remember { MutableTransitionState(false) }
    shown.targetState = s.open
    val still = LocalEInk.current // no fading, and no grey over the page
    var since by remember { mutableStateOf(0L) }
    LaunchedEffect(s.open) { since = SystemClock.uptimeMillis() }
    Box(Modifier.fillMaxSize()) {
        AnimatedVisibility(shown, enter = if (still) EnterTransition.None else fadeIn(tween(160)), exit = if (still) ExitTransition.None else fadeOut(tween(160))) {
            Box(Modifier.fillMaxSize().background(if (still) Color.Transparent else Color(0x66101418)).pointerInput(Unit) { detectTapGestures { if (SystemClock.uptimeMillis() - since > 500) s.close() } })
        }
        AnimatedVisibility(shown, Modifier.align(Alignment.BottomCenter).windowInsetsPadding(WindowInsets.safeDrawing), if (still) EnterTransition.None else slideInVertically(tween(200)) { it }, if (still) ExitTransition.None else slideOutVertically(tween(160)) { it }) {
            Box(Modifier.pointerInput(Unit) { detectTapGestures { } }.padding(start = 8.dp, end = 8.dp, top = 20.dp, bottom = 8.dp), Alignment.BottomCenter) { CaptureSheet(s) }
        }
    }
}

@Composable
fun CaptureSheet(s: CaptureState) = Surface(Modifier.widthIn(max = 560.dp).fillMaxWidth(), RoundedCornerShape(20.dp), MaterialTheme.colorScheme.surface, border = androidx.compose.foundation.BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant)) {
    Column {
        when (s.side) {
            Side.WRITE -> Write(s)
            Side.TODAY -> LogOfToday(s)
            Side.FIND -> FindNote(s)
        }
    }
}

@Composable
private fun Write(s: CaptureState) {
    val scheme = MaterialTheme.colorScheme
    s.thing?.let { About(s, it) }
    if (s.thing == null && s.screen != null) Row(Modifier.fillMaxWidth().padding(start = 16.dp, end = 12.dp, top = 8.dp), verticalAlignment = Alignment.CenterVertically) {
        Text(if (s.withScreen) "With the screenshot" else "Add the screenshot", Modifier.weight(1f), style = MaterialTheme.typography.bodySmall, color = scheme.onSurfaceVariant)
        Screenshot(s)
    }
    if (s.files.isNotEmpty()) Row(Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(start = 16.dp, end = 16.dp, top = 10.dp), Arrangement.spacedBy(8.dp)) {
        for (f in s.files) Row(Modifier.border(1.dp, scheme.outlineVariant, RoundedCornerShape(9.dp)).padding(start = 6.dp), verticalAlignment = Alignment.CenterVertically) {
            if (f.small != null) Image(f.small.asImageBitmap(), null, Modifier.size(36.dp).clip(RoundedCornerShape(6.dp)), contentScale = ContentScale.Crop) else Icon(Icons.File, null, Modifier.size(20.dp), tint = scheme.onSurfaceVariant)
            Text(shownName(f.file.name), Modifier.padding(start = 8.dp).widthIn(max = 160.dp), style = MaterialTheme.typography.bodySmall, maxLines = 1, overflow = TextOverflow.Ellipsis)
            IconButton({ s.files = s.files - f }) { Icon(Icons.Close, "Leave ${shownName(f.file.name)} out", Modifier.size(18.dp), tint = scheme.onSurfaceVariant) }
        }
    }
    Field(s)
    s.trouble?.let { t ->
        Row(Modifier.fillMaxWidth().padding(start = 16.dp, end = 8.dp), verticalAlignment = Alignment.CenterVertically) {
            Text(t.words, Modifier.weight(1f), style = MaterialTheme.typography.bodySmall, color = scheme.error)
            if (t.allow) TextButton({ s.ask(Ask.FOLDERS) }) { Text("Allow") }
        }
    }
    Next(s)
    HorizontalDivider(color = scheme.outlineVariant)
    Row(Modifier.fillMaxWidth().padding(start = 8.dp, end = 8.dp, top = 6.dp, bottom = 8.dp), verticalAlignment = Alignment.CenterVertically) {
        Tool(Icons.Task, "A task", s.task) { s.toggleTask() }
        if (s.canHear) Tool(Icons.Speak, if (s.hearing) "Stop listening" else "Speak", s.hearing) { s.hear() }
        Tool(Icons.Plus, "Add a photo, a picture or a drawing", s.adding) { s.adding = !s.adding }
        TextButton({ s.nextVault() }, Modifier.weight(1f)) {
            Text(if (s.vault == null) s.vaultName else "to ${s.vaultName}", Modifier.fillMaxWidth(), color = scheme.onSurfaceVariant, style = MaterialTheme.typography.bodyMedium, textAlign = androidx.compose.ui.text.style.TextAlign.End, maxLines = 1, overflow = TextOverflow.Ellipsis)
        }
        Button({ s.save() }, enabled = s.vault != null && (!s.empty || s.looking?.isActive == true), shape = RoundedCornerShape(12.dp)) { Text("Save") }
    }
}

/** The page or video on screen: in the capture until taken out; one only guessed at is offered instead. */
@Composable
private fun About(s: CaptureState, t: Thing) {
    val scheme = MaterialTheme.colorScheme
    Row(Modifier.fillMaxWidth().padding(start = 14.dp, end = 6.dp, top = 8.dp, bottom = 8.dp), verticalAlignment = Alignment.CenterVertically) {
        Box(Modifier.size(32.dp).background(scheme.surfaceContainerHigh, RoundedCornerShape(8.dp)), Alignment.Center) { Icon(if (t.from.startsWith("YouTube")) Icons.Play else Icons.Page, null, Modifier.size(18.dp), tint = scheme.onSurfaceVariant) }
        Column(Modifier.weight(1f).padding(horizontal = 10.dp)) {
            Text(t.title, style = MaterialTheme.typography.bodyMedium, color = if (s.withThing) scheme.onSurface else scheme.onSurfaceVariant, maxLines = 1, overflow = TextOverflow.Ellipsis)
            if (t.from.isNotEmpty()) Text(if (s.withThing) t.from else "${t.from}, left out", style = MaterialTheme.typography.bodySmall, color = scheme.onSurfaceVariant, maxLines = 1, overflow = TextOverflow.Ellipsis)
        }
        if (s.screen != null) Screenshot(s)
        if (s.withThing) IconButton({ s.leaveOut() }) { Icon(Icons.Close, "Leave the link out", Modifier.size(20.dp), tint = scheme.onSurfaceVariant) }
        else TextButton({ s.withThing = true }) { Text("Add") }
    }
    HorizontalDivider(color = scheme.outlineVariant)
}

/** The screen as it was: off until tapped. */
@Composable
private fun Screenshot(s: CaptureState) {
    val p = s.screen ?: return
    val scheme = MaterialTheme.colorScheme
    val edge = RoundedCornerShape(6.dp)
    Box(Modifier.size(48.dp).toggleable(s.withScreen) { s.withScreen = it }.semantics { contentDescription = "Add the screenshot" }, Alignment.Center) {
        Box(Modifier.size(34.dp, 44.dp).clip(edge).background(scheme.surfaceContainerHigh).border(if (s.withScreen) 2.dp else 1.dp, if (s.withScreen) scheme.primary else scheme.outlineVariant, edge)) {
            if (p.small != null) Image(p.small.asImageBitmap(), null, Modifier.fillMaxSize(), contentScale = ContentScale.Crop)
            if (s.withScreen) Box(Modifier.align(Alignment.BottomEnd).padding(2.dp).size(16.dp).background(scheme.primary, androidx.compose.foundation.shape.CircleShape), Alignment.Center) { Icon(Icons.Check, null, Modifier.size(12.dp), tint = scheme.onPrimary) }
        }
    }
}

@Composable
private fun Field(s: CaptureState) {
    val focus = remember { FocusRequester() }
    Typing(focus)
    BasicTextField(s.text, s::typed, Modifier.fillMaxWidth().focusRequester(focus).heightIn(min = 76.dp).padding(start = 16.dp, end = 16.dp, top = 14.dp, bottom = 6.dp),
        textStyle = MaterialTheme.typography.bodyLarge.copy(fontSize = 17.sp, color = MaterialTheme.colorScheme.onSurface), cursorBrush = SolidColor(MaterialTheme.colorScheme.primary), maxLines = 7,
        keyboardOptions = KeyboardOptions(capitalization = KeyboardCapitalization.Sentences, imeAction = ImeAction.Send), keyboardActions = KeyboardActions(onSend = { s.save() })) { field ->
        Box { if (s.text.text.isEmpty()) Text(if (s.hearing) "Listening…" else "Write, or just save", style = MaterialTheme.typography.bodyLarge.copy(fontSize = 17.sp), color = MaterialTheme.colorScheme.onSurfaceVariant); field() }
    }
}

/** The keyboard, once the window has the focus: asked before, Android ignores it. */
@Composable
private fun Typing(focus: FocusRequester) {
    val keyboard = LocalSoftwareKeyboardController.current
    val front = LocalWindowInfo.current.isWindowFocused
    LaunchedEffect(front) { focus.requestFocus(); if (front) keyboard?.show() }
}

/** One row, and only what fits what is being done: the way to the notes while nothing is written; then a task, a tag, a link. */
@Composable
private fun Next(s: CaptureState) = Row(Modifier.fillMaxWidth().height(48.dp).horizontalScroll(rememberScrollState()).padding(horizontal = 12.dp), Arrangement.spacedBy(7.dp), Alignment.CenterVertically) {
    val words = s.text.text
    val naming = if (s.text.selection.collapsed) namingAt(words, s.text.selection.start) else null
    val fit = naming?.let { fitting(it.typed, if (it.note) s.names.notes else s.names.tags, 8) }.orEmpty()
    when {
        s.hearing -> Wave(s.level)
        s.adding -> { Chip("Take a photo") { s.ask(Ask.PHOTO) }; Chip("Choose a picture") { s.ask(Ask.PICTURE) }; Chip("Draw") { s.ask(Ask.DRAWING) }; if (s.screen != null) Chip("Draw on the screenshot") { s.ask(Ask.MARK) } }
        naming != null && fit.isNotEmpty() -> { for (n in fit) Chip(if (naming.note) shownName(n) else "#" + n.removePrefix("#")) { s.name(naming, n) } }
        s.task -> Chip("Task" + (dayIn(words)?.let { ", ${day(it)}" } ?: ""), true) { s.toggleTask() }
        words.isBlank() -> { Chip("Diary") { s.seeToday() }; Chip("Find a note") { s.find() }; for (n in s.names.recent.take(2)) Chip(shownName(n)) { s.go(n) } }
        soundsLikeTask(words) -> Chip("Make it a task" + (dayIn(words)?.let { " for ${day(it)}" } ?: "")) { s.toggleTask() }
        else -> { Chip("# tag") { s.insert("#") }; Chip("[[ link a note") { s.insert("[[") } }
    }
}
private fun day(word: String) = if (word == "today" || word == "tomorrow") word else word.replaceFirstChar { it.uppercase() }

@Composable
private fun Chip(words: String, on: Boolean = false, tap: () -> Unit) {
    val scheme = MaterialTheme.colorScheme
    val edge = RoundedCornerShape(9.dp)
    // drawn 36 dp high, touched the whole row's height
    Box(Modifier.height(48.dp).clickable(onClick = tap), Alignment.Center) {
        Row(Modifier.height(36.dp).then(if (on) Modifier.background(scheme.primaryContainer, edge) else Modifier.border(1.dp, scheme.outlineVariant, edge)).padding(horizontal = 11.dp), verticalAlignment = Alignment.CenterVertically) {
            Text(words, style = MaterialTheme.typography.bodyMedium, color = if (on) scheme.onPrimaryContainer else scheme.onSurface, maxLines = 1)
            if (on) Icon(Icons.Check, null, Modifier.padding(start = 6.dp).size(16.dp), tint = scheme.onPrimaryContainer)
        }
    }
}

@Composable
private fun Tool(icon: ImageVector, words: String, on: Boolean, tap: () -> Unit) {
    val scheme = MaterialTheme.colorScheme
    Box(Modifier.size(48.dp).clip(RoundedCornerShape(12.dp)).background(if (on) scheme.primaryContainer else Color.Transparent).clickable(onClick = tap), Alignment.Center) {
        Icon(icon, words, Modifier.size(22.dp), tint = if (on) scheme.primary else scheme.onSurfaceVariant)
    }
}

/** How loud it hears: still when nothing is said, so one sees whether the phone listens. */
@Composable
private fun Wave(level: Float) = Row(Modifier.fillMaxWidth().height(36.dp), Arrangement.spacedBy(3.dp), Alignment.CenterVertically) {
    for (i in 0 until 26) Box(Modifier.width(3.dp).height((5 + 25 * level * (((i * 37) % 10) + 3) / 12f).dp).background(MaterialTheme.colorScheme.primary, RoundedCornerShape(2.dp)))
}

@Composable
private fun LogOfToday(s: CaptureState) {
    Row(Modifier.fillMaxWidth().padding(start = 16.dp, end = 6.dp), verticalAlignment = Alignment.CenterVertically) {
        Text("Today, " + LocalDate.now().format(DateTimeFormatter.ofPattern("d MMMM", Locale.ENGLISH)), Modifier.weight(1f), style = MaterialTheme.typography.titleMedium)
        TextButton({ s.back() }) { Text("Back") }
        TextButton({ s.openLog() }) { Text("Open") }
    }
    HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
    val lines = s.today
    if (lines.isNullOrEmpty()) Quiet(s.trouble?.words ?: if (lines == null) "Reading…" else "Nothing yet today.")
    else {
        val list = rememberLazyListState(lines.lastIndex) // the newest in view
        LazyColumn(Modifier.heightIn(max = 380.dp), list) {
            items(lines) { l ->
                Row(Modifier.fillMaxWidth().clickable { s.go(l.path, l.line) }.heightIn(min = 48.dp).padding(horizontal = 16.dp, vertical = 10.dp)) {
                    Text(l.time, Modifier.width(48.dp), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    Text(l.text, style = MaterialTheme.typography.bodyMedium, maxLines = 4, overflow = TextOverflow.Ellipsis)
                }
            }
        }
    }
    HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
    TextButton({ s.back() }, Modifier.padding(horizontal = 4.dp, vertical = 4.dp)) { Text("Add a line…") }
}

@Composable
private fun FindNote(s: CaptureState) {
    var words by remember { mutableStateOf("") }
    val focus = remember { FocusRequester() }
    val hits = fitting(words, if (words.isBlank()) s.names.recent.ifEmpty { s.names.notes } else s.names.notes, 5)
    Typing(focus)
    Row(Modifier.fillMaxWidth().padding(start = 16.dp, end = 6.dp), verticalAlignment = Alignment.CenterVertically) {
        BasicTextField(words, { words = it }, Modifier.weight(1f).focusRequester(focus).padding(vertical = 14.dp), textStyle = MaterialTheme.typography.bodyLarge.copy(color = MaterialTheme.colorScheme.onSurface), singleLine = true,
            cursorBrush = SolidColor(MaterialTheme.colorScheme.primary), keyboardOptions = KeyboardOptions(imeAction = ImeAction.Go), keyboardActions = KeyboardActions(onGo = { hits.firstOrNull()?.let { s.go(it) } })) { field ->
            Box { if (words.isEmpty()) Text("Find a note", style = MaterialTheme.typography.bodyLarge, color = MaterialTheme.colorScheme.onSurfaceVariant); field() }
        }
        TextButton({ s.back() }) { Text("Back") }
    }
    HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
    if (hits.isEmpty()) Quiet(if (s.names.notes.isEmpty()) "Reading the vault…" else "No note has that name.")
    for (n in hits) Line(shownName(n), n.substringBeforeLast('/', ""), Icons.File, lines = 1) { s.go(n) }
}

/** What is left after the box: a small bar, gone by itself. `gone`: nothing more to say. */
@Composable
fun CaptureSaid(s: CaptureState, gone: () -> Unit) {
    val now = s.bar
    LaunchedEffect(now) {
        if (now?.stays == true) return@LaunchedEffect
        if (now != null) delay(if (now.undo != null || now.goOn) 5000 else 2500)
        if (s.bar == now) { s.bar = null; gone() }
    }
    if (now == null) return
    // the inverse of the page, in both looks: it lies over any app
    Surface(Modifier.padding(12.dp), RoundedCornerShape(12.dp), Color(0xFF23272C), Color.White) {
        Row(Modifier.heightIn(min = 48.dp).padding(start = 16.dp, end = 6.dp), verticalAlignment = Alignment.CenterVertically) {
            Text(now.words, Modifier.weight(1f, false).padding(vertical = 12.dp).padding(end = 10.dp), style = MaterialTheme.typography.bodyMedium)
            if (now.undo != null) Act("Undo") { s.undo() }
            if (now.see) Act("See it") { s.reopen(Side.TODAY) }
            if (now.goOn) Act("Go on") { s.reopen() }
        }
    }
}

@Composable
private fun Act(words: String, tap: () -> Unit) = TextButton(tap) { Text(words, color = Color(0xFF9BE0B3), style = MaterialTheme.typography.bodyMedium) }
