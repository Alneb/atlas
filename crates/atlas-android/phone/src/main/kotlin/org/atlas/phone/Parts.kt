package org.atlas.phone

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.requiredSize
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.selection.toggleable
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp

/** The pieces every screen is made of: one bar, one row, one heading, one empty line, one box to tick. */

@Composable
fun Bar(title: String, back: (() -> Unit)? = null, under: String = "", actions: @Composable () -> Unit = {}) {
    Row(Modifier.fillMaxWidth().heightIn(min = 56.dp).padding(start = if (back == null) 20.dp else 4.dp, end = 8.dp), verticalAlignment = Alignment.CenterVertically) {
        if (back != null) IconButton(back) { Icon(Icons.Back, "Back") }
        Column(Modifier.weight(1f)) {
            Text(title, style = if (back == null) MaterialTheme.typography.titleLarge else MaterialTheme.typography.titleMedium, maxLines = 1, overflow = TextOverflow.Ellipsis)
            if (under.isNotEmpty()) Text(under, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant, maxLines = 1, overflow = TextOverflow.Ellipsis)
        }
        actions()
    }
}

@Composable
fun Line(title: String, detail: String = "", icon: ImageVector? = null, end: String = "", lines: Int = 2, lead: (@Composable () -> Unit)? = null, faint: Boolean = false, click: (() -> Unit)? = null) {
    Row(Modifier.fillMaxWidth().then(if (click != null) Modifier.clickable(onClick = click) else Modifier).heightIn(min = 52.dp).padding(horizontal = 20.dp, vertical = 9.dp), verticalAlignment = Alignment.CenterVertically) {
        lead?.invoke()
        if (icon != null) Icon(icon, null, Modifier.padding(end = 14.dp).size(20.dp), tint = MaterialTheme.colorScheme.onSurfaceVariant)
        Column(Modifier.weight(1f)) {
            Text(title, style = MaterialTheme.typography.bodyLarge, color = if (faint) MaterialTheme.colorScheme.onSurfaceVariant else Color.Unspecified, maxLines = lines, overflow = TextOverflow.Ellipsis)
            if (detail.isNotEmpty()) Text(detail, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant, maxLines = 2, overflow = TextOverflow.Ellipsis)
        }
        if (end.isNotEmpty()) Text(end, Modifier.padding(start = 12.dp), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
    }
}

@Composable
fun Part(title: String, more: String = "", tap: () -> Unit = {}) {
    Column {
        HorizontalDivider(Modifier.padding(top = 10.dp), color = MaterialTheme.colorScheme.outlineVariant)
        Row(Modifier.fillMaxWidth().heightIn(min = 44.dp).padding(start = 20.dp, end = 8.dp), verticalAlignment = Alignment.CenterVertically) {
            Text(title, Modifier.weight(1f), style = MaterialTheme.typography.titleSmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
            if (more.isNotEmpty()) TextButton(tap) { Text(more, style = MaterialTheme.typography.bodySmall) }
        }
    }
}

@Composable
fun Quiet(text: String) = Text(text, Modifier.fillMaxWidth().padding(horizontal = 20.dp, vertical = 12.dp), style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)

@Composable
fun Tick(done: Boolean, modifier: Modifier = Modifier, change: () -> Unit) {
    val scheme = MaterialTheme.colorScheme
    // drawn small, touched large: a finger beside it would open the note
    Box(modifier.size(24.dp), Alignment.Center) {
        Box(Modifier.requiredSize(44.dp).clip(CircleShape).toggleable(done, role = Role.Checkbox) { change() }, Alignment.Center) {
            Box(Modifier.size(20.dp).border(1.6.dp, if (done) scheme.primary else scheme.outline, CircleShape).background(if (done) scheme.primary else scheme.surface, CircleShape), Alignment.Center) {
                if (done) Icon(Icons.Check, null, Modifier.size(14.dp), scheme.onPrimary)
            }
        }
    }
}

/** What is playing, above the tabs: a tap goes to it, and it is paused or closed here. */
@Composable
fun PlayerBar(p: Playing, go: () -> Unit, turn: () -> Unit, close: () -> Unit) = Column(Modifier.fillMaxWidth()) {
    Box(Modifier.fillMaxWidth(p.part).height(2.dp).background(MaterialTheme.colorScheme.primary))
    Row(Modifier.fillMaxWidth().clickable(onClick = go).heightIn(min = 56.dp).padding(start = 20.dp, end = 8.dp), verticalAlignment = Alignment.CenterVertically) {
        Column(Modifier.weight(1f)) {
            Text(p.title, style = MaterialTheme.typography.bodyLarge, maxLines = 1, overflow = TextOverflow.Ellipsis)
            val under = p.wrong.ifEmpty { p.under }
            if (under.isNotEmpty()) Text(under, style = MaterialTheme.typography.bodySmall, color = if (p.wrong.isEmpty()) MaterialTheme.colorScheme.onSurfaceVariant else MaterialTheme.colorScheme.error, maxLines = 1, overflow = TextOverflow.Ellipsis)
        }
        IconButton(turn) { Icon(if (p.on) Icons.Pause else Icons.Start, if (p.on) "Pause" else "Play") }
        IconButton(close) { Icon(Icons.Close, "Close the player") }
    }
}
