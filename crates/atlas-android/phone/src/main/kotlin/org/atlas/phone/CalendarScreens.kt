package org.atlas.phone

import android.app.DatePickerDialog
import android.app.TimePickerDialog
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectHorizontalDragGestures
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
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardCapitalization
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.launch
import java.time.LocalDate
import java.time.LocalDateTime
import java.time.LocalTime
import java.time.format.DateTimeFormatter
import java.time.format.TextStyle
import java.util.Locale
import kotlin.math.abs

/** What can be done with a day, an event or a dated task; null where the calendar is only looked at. */
class CalendarActs(val add: (LocalDate) -> Unit, val edit: (Event) -> Unit, val delete: (Event, String) -> Unit, val answer: (Event, String) -> Unit, val moveTask: (Task, LocalDate) -> Unit, val deleteTask: (Task) -> Unit)
val LocalCalendar = staticCompositionLocalOf<CalendarActs?> { null }

/** The month's grid starts on the Monday of the week its first day is in; the agenda goes on after it. */
fun monthStart(day: LocalDate): LocalDate = day.withDayOfMonth(1).let { it.minusDays((it.dayOfWeek.value - 1).toLong()) }
const val MONTH_DAYS = 70

/** An event's own colour, where the calendar says one as `#rrggbb`. On e-ink everything is black. */
@Composable
private fun colourOf(e: Event): Color = if (LocalEInk.current) MaterialTheme.colorScheme.primary
    else runCatching { Color(android.graphics.Color.parseColor(e.colour.take(7))) }.getOrDefault(MaterialTheme.colorScheme.primary)

/** An event; a tap shows the rest of it: its day or days, its place, what it says, its note, and what can be done with it. */
@OptIn(ExperimentalLayoutApi::class)
@Composable
fun EventLine(e: Event, day: LocalDate, open: (String) -> Unit) {
    var whole by rememberSaveable(e.title, e.start.toString()) { mutableStateOf(false) }
    var going by remember { mutableStateOf(false) }
    val scheme = MaterialTheme.colorScheme
    val acts = LocalCalendar.current
    Column(Modifier.fillMaxWidth().background(if (whole) scheme.surfaceContainer else scheme.surface)) {
        val answer = if (e.answer == "NEEDS-ACTION") "Not answered" else ""
        Line(e.title, listOf(span(e, day), if (whole) "" else e.place, answer).filter { it.isNotEmpty() }.joinToString(" · "), lines = if (whole) 6 else 2,
            lead = { Box(Modifier.padding(end = 14.dp).width(4.dp).height(34.dp).background(colourOf(e), RoundedCornerShape(2.dp))) }, click = { whole = !whole })
        if (whole) Column(Modifier.fillMaxWidth().padding(start = 38.dp, end = 20.dp, bottom = 10.dp), Arrangement.spacedBy(6.dp)) {
            // an all-day event ends at the start of the day after its last
            val last = (if (e.allDay) e.end.minusMinutes(1) else e.end).toLocalDate().let { if (it < e.start.toLocalDate()) e.start.toLocalDate() else it }
            if (last != e.start.toLocalDate()) Text("${dayMonth(e.start.toLocalDate())} – ${dayMonth(last)}", style = MaterialTheme.typography.bodyMedium)
            if (e.repeats) Text(if (e.rule.isEmpty()) "Repeats" else ruleWords(e.rule, e.start.toLocalDate()), style = MaterialTheme.typography.bodyMedium)
            if (e.place.isNotEmpty()) Words(e.place, style = MaterialTheme.typography.bodyMedium)
            if (e.about.isNotEmpty()) Words(e.about, style = MaterialTheme.typography.bodyMedium)
            if (e.calendar.isNotEmpty()) Text(e.calendar, style = MaterialTheme.typography.bodySmall, color = scheme.onSurfaceVariant)
            val pad = PaddingValues(end = 20.dp, top = 8.dp, bottom = 8.dp)
            FlowRow {
                if (e.note.isNotEmpty()) TextButton({ open(e.note) }, contentPadding = pad) { Text("Open its note") }
                if (acts != null && e.writable) {
                    TextButton({ acts.edit(e) }, contentPadding = pad) { Text("Edit") }
                    TextButton({ going = true }, contentPadding = pad) { Text("Delete") }
                }
            }
            if (acts != null && e.answer.isNotEmpty()) FlowRow {
                for ((how, says) in listOf("ACCEPTED" to "Going", "TENTATIVE" to "Maybe", "DECLINED" to "Not going"))
                    TextButton({ acts.answer(e, how) }, enabled = e.answer != how, contentPadding = pad) { Text(if (e.answer == how) "✓ $says" else says) }
            }
        }
    }
    if (going && acts != null) if (e.repeats) WhichOnes("Delete “${e.title}”", true, { going = false }) { going = false; acts.delete(e, it) }
        else { going = false; acts.delete(e, "this") }
}

/** Which of a repeating event's times a change is for. */
@Composable
private fun WhichOnes(title: String, one: Boolean, close: () -> Unit, choose: (String) -> Unit) = AlertDialog(close, { }, title = { Text(title, style = MaterialTheme.typography.titleMedium) }, dismissButton = { TextButton(close) { Text("Cancel") } }, text = {
    Column { for ((scope, says) in listOf("this" to "Only this one", "following" to "This one and those after it", "all" to "All of them")) if (one || scope != "this")
        Text(says, Modifier.fillMaxWidth().clickable(role = Role.Button) { choose(scope) }.padding(vertical = 14.dp), style = MaterialTheme.typography.bodyLarge) }
})

/** A task ticked is shown so at once; the list read again takes it away. A note with a day of its own (`due:`) has no box.
 *  Held, it can go to another day. */
@Composable
fun TaskLine(t: Task, today: LocalDate, tick: (Task, () -> Unit) -> Unit, openAt: (String, Int) -> Unit, day: Boolean = true) {
    var done by remember(t) { mutableStateOf(false) }
    var menu by remember { mutableStateOf(false) }
    val acts = LocalCalendar.current.takeIf { t.line > 0 && t.due != null }
    val context = LocalContext.current
    Box {
        Line(
            plain(t.title), lines = 5, end = t.due?.takeIf { day }?.let { if (it == today) "" else if (it < today) dayMonth(it) else dayName(it, today) } ?: "", faint = done,
            icon = if (t.line == 0) Icons.File else null, hold = if (acts == null) null else ({ menu = true }),
            lead = if (t.line == 0) null else ({ Tick(done) { if (!done) { done = true; tick(t) { done = false } } }; Box(Modifier.width(14.dp)) }), click = { openAt(t.path, t.line) },
        )
        if (acts != null) Box(Modifier.align(Alignment.BottomEnd).padding(end = 20.dp)) {
            DropdownMenu(menu, { menu = false }) {
                @Composable fun item(words: String, act: () -> Unit) = DropdownMenuItem({ Text(words) }, { menu = false; act() })
                if (t.due != today) item("Move to today") { acts.moveTask(t, today) }
                if (t.due != today.plusDays(1)) item("Move to tomorrow") { acts.moveTask(t, today.plusDays(1)) }
                val monday = today.plusDays((8 - today.dayOfWeek.value).toLong())
                if (t.due != monday) item("Move to next Monday") { acts.moveTask(t, monday) }
                item("Move to another day") { pickDay(context, t.due!!) { acts.moveTask(t, it) } }
                item("Delete the task") { acts.deleteTask(t) }
            }
        }
    }
}

private fun pickDay(context: android.content.Context, from: LocalDate, take: (LocalDate) -> Unit) =
    DatePickerDialog(context, { _, y, m, d -> take(LocalDate.of(y, m + 1, d)) }, from.year, from.monthValue - 1, from.dayOfMonth).show()
private fun pickTime(context: android.content.Context, from: LocalTime, take: (LocalTime) -> Unit) =
    TimePickerDialog(context, { _, h, m -> take(LocalTime.of(h, m)) }, from.hour, from.minute, true).show()

/** A week, or the whole month when its name is pressed; under it the days from the one chosen on. A stroke to the side goes
 *  to the next week or month. */
@Composable
fun CalendarScreen(at: LocalDate, today: LocalDate, from: Loaded<List<Day>>, missing: String?, go: (LocalDate) -> Unit, tick: (Task, () -> Unit) -> Unit, open: (String) -> Unit, retry: () -> Unit, openAt: (String, Int) -> Unit = { p, _ -> open(p) }, wholeMonth: Boolean = false, whole: (Boolean) -> Unit = {}) = Column(Modifier.fillMaxSize()) {
    val scheme = MaterialTheme.colorScheme
    val acts = LocalCalendar.current
    fun step(n: Long): LocalDate = if (wholeMonth) at.plusMonths(n) else at.plusWeeks(n)
    Bar(at.format(DateTimeFormatter.ofPattern("MMMM yyyy", Locale.ENGLISH))) {
        if (at != today) TextButton({ go(today) }) { Text("Today") }
        TextButton({ whole(!wholeMonth) }) { Text(if (wholeMonth) "Week" else "Month") }
        IconButton({ go(step(-1)) }) { Icon(Icons.Before, if (wholeMonth) "The month before" else "The week before") }
        IconButton({ go(step(1)) }) { Icon(Icons.Next, if (wholeMonth) "The month after" else "The week after") }
        if (acts != null) IconButton({ acts.add(at) }) { Icon(Icons.Plus, "Add an event or a task") }
    }
    val monday = at.minusDays((at.dayOfWeek.value - 1).toLong())
    val first = if (wholeMonth) monthStart(at) else monday
    val weeks = if (!wholeMonth) 1 else (java.time.temporal.ChronoUnit.DAYS.between(first, at.withDayOfMonth(at.lengthOfMonth())) / 7 + 1).toInt()
    val busy = remember(from.value) { from.value.orEmpty().associateBy { it.date } }
    val stroke by rememberUpdatedState { n: Long -> go(step(n)) }
    Column(Modifier.fillMaxWidth().padding(horizontal = 12.dp).pointerInput(Unit) {
        var x = 0f
        detectHorizontalDragGestures({ x = 0f }, { if (abs(x) > 48.dp.toPx()) stroke(if (x < 0) 1 else -1) }) { change, by -> x += by; change.consume() }
    }) {
        Row(Modifier.fillMaxWidth()) { for (i in 0L..6L) Text(first.plusDays(i).dayOfWeek.getDisplayName(TextStyle.SHORT, Locale.ENGLISH), Modifier.weight(1f), style = MaterialTheme.typography.labelMedium, color = scheme.onSurfaceVariant, textAlign = androidx.compose.ui.text.style.TextAlign.Center) }
        for (w in 0 until weeks) Row(Modifier.fillMaxWidth()) { for (i in 0L..6L) DayCell(first.plusDays(w * 7 + i), at, today, busy[first.plusDays(w * 7 + i)], wholeMonth, Modifier.weight(1f), go) }
    }
    LazyScreen(from, retry) { all ->
        if (missing != null) item { Quiet(missing) }
        val days = all.filter { it.date >= at && (it.date == at || it.events.isNotEmpty() || it.tasks.isNotEmpty()) }
        for (d in (if (days.firstOrNull()?.date == at) days else listOf(Day(at, emptyList(), emptyList())) + days)) {
            item(key = "day ${d.date}") { Part(dayName(d.date, today), if (acts != null && d.date == at) "Add" else "") { acts?.add?.invoke(d.date) } }
            if (d.events.isEmpty() && d.tasks.isEmpty()) item { Quiet("Nothing planned.") }
            items(d.events) { EventLine(it, d.date, open) }
            items(d.tasks) { TaskLine(it, today, tick, openAt, day = false) }
        }
    }
}

@Composable
private fun DayCell(d: LocalDate, at: LocalDate, today: LocalDate, has: Day?, wholeMonth: Boolean, modifier: Modifier, go: (LocalDate) -> Unit) {
    val scheme = MaterialTheme.colorScheme
    val black = LocalEInk.current; val on = d == at
    val ink = if (on && black) scheme.onPrimary else if (d == today) scheme.primary else if (wholeMonth && d.month != at.month) scheme.onSurfaceVariant else scheme.onSurface
    val n = has?.let { it.events.size + it.tasks.size } ?: 0
    Column(modifier.clip(RoundedCornerShape(10.dp)).background(if (on) (if (black) scheme.primary else scheme.primaryContainer) else scheme.surface).clickable { go(d) }
        .semantics { selected = on; contentDescription = "${d.dayOfMonth} ${d.month.getDisplayName(TextStyle.FULL, Locale.ENGLISH)}" + if (n > 0) ", $n planned" else "" }.padding(vertical = 6.dp), horizontalAlignment = Alignment.CenterHorizontally) {
        Text("${d.dayOfMonth}", style = MaterialTheme.typography.bodyLarge.copy(fontWeight = if (d == today) FontWeight.Bold else FontWeight.Normal), color = ink)
        // one dot for each thing, three at most, an event's in its colour
        Row(Modifier.padding(top = 2.dp).height(5.dp), Arrangement.spacedBy(2.dp)) {
            val dots = has?.events.orEmpty().map { colourOf(it) } + List(has?.tasks?.size ?: 0) { scheme.onSurfaceVariant }
            for (c in dots.take(3)) Box(Modifier.size(5.dp).background(if (on && black) scheme.onPrimary else c, CircleShape))
        }
    }
}

/** An event or a task of a day: made new, or an event changed. It stays open, with what was typed, until it is saved.
 *  `save` answers what went wrong, or null. */
@Composable
fun EventForm(first: Planned, calendars: List<Calendar>, today: LocalDate, close: () -> Unit, save: suspend (Planned, String) -> String?) = Column(Modifier.fillMaxSize().imePadding()) {
    var d by remember { mutableStateOf(first) }
    var wrong by remember { mutableStateOf<String?>(null) }
    var busy by remember { mutableStateOf(false) }
    var which by remember { mutableStateOf(false) }
    val work = rememberCoroutineScope()
    val context = LocalContext.current
    val old = d.old
    fun send(scope: String) { which = false; busy = true; work.launch { wrong = save(d, scope); busy = false; if (wrong == null) close() } }
    fun done() { wrong = d.wrong(); if (wrong != null || busy) return
        when { old != null && d == first -> close(); old != null && old.repeats && d.calendar == first.calendar -> which = true; else -> send(if (old?.repeats == true) "all" else "this") } }
    Bar(if (old != null) "Edit the event" else if (d.task) "New task" else "New event", close) { Button({ done() }, enabled = !busy) { Text(if (busy) "Saving…" else "Save") } }
    HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
    val title = remember { FocusRequester() }
    LaunchedEffect(Unit) { if (old == null) runCatching { title.requestFocus() } }
    Column(Modifier.weight(1f).verticalScroll(rememberScrollState()).padding(horizontal = 20.dp, vertical = 14.dp), Arrangement.spacedBy(14.dp)) {
        wrong?.let { Text(it, style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.error) }
        // a vault without a calendar still has its tasks
        if (old == null && calendars.isNotEmpty()) Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) { Choice("Event", !d.task) { d = d.copy(task = false) }; Choice("Task", d.task) { d = d.copy(task = true) } }
        Field("Title", d.title, Modifier.focusRequester(title)) { d = d.copy(title = it) }
        if (d.task) Setting("Day") { Value(dayName(d.start.toLocalDate(), today)) { pickDay(context, d.start.toLocalDate()) { d = d.from(it.atTime(d.start.toLocalTime())) } } }
        else {
            Setting("All day") { Switch(d.allDay, { all -> d = if (all) d.copy(allDay = true, start = d.start.toLocalDate().atStartOfDay(), end = d.end.toLocalDate().coerceAtLeast(d.start.toLocalDate()).plusDays(1).atStartOfDay())
                else d.start.toLocalDate().atTime(9, 0).let { s -> d.copy(allDay = false, start = s, end = d.last.atTime(10, 0)) } }) }
            Setting("Starts") {
                Value(dayName(d.start.toLocalDate(), today)) { pickDay(context, d.start.toLocalDate()) { d = d.from(it.atTime(d.start.toLocalTime())) } }
                if (!d.allDay) Value(d.start.format(CLOCK)) { pickTime(context, d.start.toLocalTime()) { d = d.from(d.start.toLocalDate().atTime(it)) } }
            }
            Setting("Ends") {
                Value(dayName(d.last, today)) { pickDay(context, d.last) { d = d.copy(end = if (d.allDay) it.plusDays(1).atStartOfDay() else it.atTime(d.end.toLocalTime())) } }
                if (!d.allDay) Value(d.end.format(CLOCK)) { pickTime(context, d.end.toLocalTime()) { d = d.copy(end = d.end.toLocalDate().atTime(it)) } }
            }
            val day = d.start.toLocalDate()
            Setting("Repeats") { Pick(ruleWords(d.rule, day), repeats(day).let { all -> if (first.rule.isEmpty() || all.any { it.first == first.rule }) all else all + (first.rule to ruleWords(first.rule, day)) }) { d = d.copy(rule = it) } }
            if (calendars.size > 1) Setting("Calendar") { Pick((calendars.firstOrNull { it.id == d.calendar } ?: calendars[0]).name, calendars.map { it.id to it.name }) { d = d.copy(calendar = it) } }
            Field("Place", d.place) { d = d.copy(place = it) }
            Field("Notes", d.about, lines = 4) { d = d.copy(about = it) }
        }
    }
    // a changed rule or a changed series is not one occurrence's
    if (which) WhichOnes("Change which ones?", d.rule == first.rule, { which = false }) { send(it) }
}

@Composable
private fun Field(name: String, value: String, modifier: Modifier = Modifier, lines: Int = 1, type: (String) -> Unit) =
    OutlinedTextField(value, type, modifier.fillMaxWidth(), label = { Text(name) }, singleLine = lines == 1, minLines = lines, shape = RoundedCornerShape(12.dp), keyboardOptions = KeyboardOptions(capitalization = KeyboardCapitalization.Sentences))
@Composable
private fun Setting(name: String, what: @Composable () -> Unit) = Row(Modifier.fillMaxWidth().heightIn(min = 48.dp), Arrangement.spacedBy(8.dp), Alignment.CenterVertically) { Text(name, Modifier.weight(1f), style = MaterialTheme.typography.bodyLarge); what() }
@Composable
private fun Value(words: String, press: () -> Unit) = Text(words, Modifier.clip(RoundedCornerShape(10.dp)).ground(RoundedCornerShape(10.dp)).clickable(role = Role.Button, onClick = press).padding(horizontal = 14.dp, vertical = 11.dp), style = MaterialTheme.typography.bodyLarge)
@Composable
private fun Pick(now: String, all: List<Pair<String, String>>, take: (String) -> Unit) = Box {
    var on by remember { mutableStateOf(false) }
    Value(now) { on = true }
    DropdownMenu(on, { on = false }) { for ((id, says) in all) DropdownMenuItem({ Text(says) }, { on = false; take(id) }) }
}
@Composable
private fun Choice(words: String, on: Boolean, press: () -> Unit) {
    val scheme = MaterialTheme.colorScheme; val shape = RoundedCornerShape(10.dp); val black = LocalEInk.current
    Text(words, Modifier.clip(shape).background(if (on) (if (black) scheme.primary else scheme.primaryContainer) else scheme.surface).border(1.dp, if (on && !black) scheme.primaryContainer else scheme.outline, shape)
        .clickable(role = Role.Tab, onClick = press).semantics { selected = on }.padding(horizontal = 18.dp, vertical = 11.dp), style = MaterialTheme.typography.bodyLarge, color = if (on && black) scheme.onPrimary else scheme.onSurface)
}

/** What was just done, for a while, with the way back. */
@Composable
fun UndoBar(words: String, undo: () -> Unit) = Column {
    HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
    Row(Modifier.fillMaxWidth().heightIn(min = 52.dp).padding(start = 20.dp, end = 8.dp), verticalAlignment = Alignment.CenterVertically) { Text(words, Modifier.weight(1f), style = MaterialTheme.typography.bodyMedium, maxLines = 2); TextButton(undo) { Text("Undo") } }
}
