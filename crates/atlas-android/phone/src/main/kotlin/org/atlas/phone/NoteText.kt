package org.atlas.phone

import android.graphics.BitmapFactory
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.IntrinsicSize
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.InlineTextContent
import androidx.compose.foundation.text.appendInlineContent
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.LocalTextStyle
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.runtime.compositionLocalOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.produceState
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.text.LinkAnnotation
import androidx.compose.ui.text.Placeholder
import androidx.compose.ui.text.PlaceholderVerticalAlign
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.TextLinkStyles
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.text.withLink
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

/** What a note's text may do: follow a link, tick a task, open itself in the editor, read a file of the vault. */
class NoteActions(
    val follow: (to: String, wiki: Boolean) -> Unit = { _, _ -> },
    /** `done`: whether it is done now; `refused` puts the box back. */
    val tick: (line: Int, done: Boolean, refused: () -> Unit) -> Unit = { _, _, _ -> },
    val edit: () -> Unit = {},
    val picture: (target: String) -> ByteArray? = { null },
    /** A catalogued thing's cover, from its address. */
    val cover: (address: String) -> ByteArray? = { null },
    val files: List<String> = emptyList(),
    /** A `.base` put in the note, its views as this note shows them. */
    val base: (target: String) -> List<BaseView>? = { null },
)
val LocalNote = compositionLocalOf { NoteActions() }

/** A line of a note: its words, links, code and formulas. */
@Composable
fun Words(text: String, modifier: Modifier = Modifier, style: TextStyle = LocalTextStyle.current, color: Color = MaterialTheme.colorScheme.onSurface) {
    val act = LocalNote.current
    val pieces = remember(text) { spans(text) }
    val density = LocalDensity.current
    val scheme = MaterialTheme.colorScheme
    val size = with(density) { style.fontSize.toPx() }
    val formulas = remember(text, size, color) { pieces.filterIsInstance<Span.Math>().associate { it.tex to Formula.draw(it.tex, size, color.toArgb()) } }
    val links = TextLinkStyles(SpanStyle(color = scheme.primary, textDecoration = if (LocalEInk.current) TextDecoration.Underline else null)) // black there, as the words are
    val shown = buildAnnotatedString {
        for (p in pieces) when (p) {
            is Span.Text -> withStyle(SpanStyle(
                fontWeight = if (p.bold) FontWeight.SemiBold else null, fontStyle = if (p.italic) FontStyle.Italic else null,
                textDecoration = if (p.struck) TextDecoration.LineThrough else null, background = if (p.marked) scheme.primaryContainer else Color.Unspecified,
            )) { append(p.text) }
            is Span.Code -> withStyle(SpanStyle(fontFamily = FontFamily.Monospace, fontSize = style.fontSize * 0.9f, background = scheme.surfaceVariant)) { append(p.text) }
            is Span.Tag -> withStyle(SpanStyle(color = scheme.onSurfaceVariant)) { append(p.text) }
            is Span.Link -> withLink(LinkAnnotation.Clickable(p.to, links) { act.follow(p.to, p.wiki) }) { append(p.text) }
            is Span.Math -> if (formulas[p.tex] != null) appendInlineContent(p.tex, p.tex)
                else withStyle(SpanStyle(fontFamily = FontFamily.Monospace, fontSize = style.fontSize * 0.9f)) { append(p.tex) }
        }
    }
    val inline = formulas.mapNotNull { (tex, image) -> image?.let { tex to inlined(it, density) } }.toMap()
    Text(shown, modifier, style = style, color = color, inlineContent = inline)
}

private fun inlined(image: ImageBitmap, density: androidx.compose.ui.unit.Density) = with(density) {
    InlineTextContent(Placeholder(image.width.toSp(), image.height.toSp(), PlaceholderVerticalAlign.TextCenter)) { alt ->
        Image(image, alt, Modifier.size(image.width.toDp(), image.height.toDp()))
    }
}

@Composable
fun NoteBlock(b: Block) {
    val scheme = MaterialTheme.colorScheme
    val type = MaterialTheme.typography
    when (b) {
        is Block.Heading -> Words(b.text, Modifier.padding(top = if (b.level <= 2) 18.dp else 12.dp, bottom = 6.dp), when (b.level) {
            1 -> type.headlineMedium.copy(fontSize = 23.sp, lineHeight = 30.sp); 2 -> type.titleLarge.copy(fontSize = 19.sp); 3 -> type.titleMedium; else -> type.titleSmall.copy(fontSize = 15.sp)
        })
        is Block.Paragraph -> Words(b.text, Modifier.padding(vertical = 5.dp), type.bodyLarge)
        is Block.Item -> ListItem(b)
        is Block.Quote -> Row(Modifier.padding(vertical = 6.dp).height(IntrinsicSize.Min)) {
            Box(Modifier.width(3.dp).fillMaxHeight().background(scheme.outline, RoundedCornerShape(2.dp)))
            Column(Modifier.padding(start = 12.dp)) { b.blocks.forEach { NoteBlock(it) } }
        }
        is Block.Callout -> Row(Modifier.fillMaxWidth().padding(vertical = 8.dp).height(IntrinsicSize.Min).clip(RoundedCornerShape(8.dp)).ground(RoundedCornerShape(8.dp))) {
            val tone = if (LocalEInk.current) scheme.primary else when (b.kind) { "warning", "caution", "attention" -> Color(0xFFC8881E); "danger", "error", "bug", "failure", "fail", "missing" -> scheme.error; else -> scheme.primary }
            Box(Modifier.width(3.dp).fillMaxHeight().background(tone))
            Column(Modifier.padding(horizontal = 12.dp, vertical = 9.dp)) {
                Words(b.title.ifEmpty { b.kind.replaceFirstChar { it.uppercase() } }, style = type.bodyLarge.copy(fontWeight = FontWeight.SemiBold), color = tone)
                b.blocks.forEach { NoteBlock(it) }
            }
        }
        is Block.Code -> Box(Modifier.fillMaxWidth().padding(vertical = 8.dp).clip(RoundedCornerShape(8.dp)).ground(RoundedCornerShape(8.dp)).horizontalScroll(rememberScrollState())) {
            Text(b.text, Modifier.padding(12.dp), style = TextStyle(fontFamily = FontFamily.Monospace, fontSize = 13.sp, lineHeight = 19.sp), color = scheme.onSurface, softWrap = false)
        }
        is Block.Formula -> {
            val size = with(LocalDensity.current) { 18.sp.toPx() }
            val color = scheme.onSurface.toArgb()
            val image = remember(b.tex, size, color) { Formula.draw(b.tex, size, color) }
            Box(Modifier.fillMaxWidth().padding(vertical = 10.dp).horizontalScroll(rememberScrollState()), Alignment.Center) {
                if (image != null) with(LocalDensity.current) { Image(image, b.tex, Modifier.size(image.width.toDp(), image.height.toDp())) }
                else Text(b.tex, style = TextStyle(fontFamily = FontFamily.Monospace, fontSize = 13.sp), color = scheme.onSurfaceVariant)
            }
        }
        is Block.Table -> Column(Modifier.padding(vertical = 8.dp).horizontalScroll(rememberScrollState()).width(IntrinsicSize.Max).border(1.dp, scheme.outlineVariant, RoundedCornerShape(6.dp))) {
            TableRow(b.head, true)
            b.rows.forEach { HorizontalDivider(color = scheme.outlineVariant); TableRow(it, false) }
        }
        is Block.Embed -> if (b.target.substringBefore('#').endsWith(".base", true)) Base(b.target) else Picture(b)
        is Block.Other -> Elsewhere("In the editor: " + b.names.distinct().joinToString(", ") { n -> n.substringAfterLast('.').replace('-', ' ').replaceFirstChar { it.uppercase() } })
        is Block.View -> {} // the note's screen draws it: it needs the note's properties
        Block.Rule -> HorizontalDivider(Modifier.padding(vertical = 14.dp), color = scheme.outlineVariant)
    }
}

@Composable
private fun TableRow(cells: List<String>, head: Boolean) = Row(if (head) Modifier.background(MaterialTheme.colorScheme.surfaceContainer) else Modifier) {
    val style = MaterialTheme.typography.bodyMedium.copy(fontWeight = if (head) FontWeight.SemiBold else FontWeight.Normal)
    for (c in cells) Box(Modifier.width(140.dp).padding(horizontal = 10.dp, vertical = 7.dp)) { Words(c, style = style) }
}

@Composable
private fun ListItem(b: Block.Item) {
    val act = LocalNote.current
    val scheme = MaterialTheme.colorScheme
    var changed by remember(b) { mutableStateOf(false) } // shown at once, before the vault has answered
    val done = b.task != null && b.task != changed
    Row(Modifier.fillMaxWidth().padding(start = (b.depth.coerceAtMost(6) * 18).dp, top = 2.dp, bottom = 2.dp)) {
        if (b.task != null) Tick(done, Modifier.offset(y = (-1).dp)) { if (!changed) { changed = true; act.tick(b.line, b.task) { changed = false } } }
        else Text(b.mark ?: "•", Modifier.widthIn(min = 22.dp).padding(end = 6.dp), style = MaterialTheme.typography.bodyLarge, color = scheme.onSurfaceVariant)
        val (words, fields) = remember(b) { if (b.task != null) taskParts(b.text) else b.text to "" }
        Column(Modifier.padding(start = if (b.task != null) 8.dp else 0.dp)) {
            Words(words, Modifier, MaterialTheme.typography.bodyLarge, if (done) scheme.onSurfaceVariant else scheme.onSurface)
            if (fields.isNotEmpty()) Text(fields, style = MaterialTheme.typography.bodySmall, color = scheme.onSurfaceVariant)
        }
    }
}

/** A part only the editor draws: said, and a tap away. */
@Composable
private fun Elsewhere(what: String) {
    val act = LocalNote.current
    Row(Modifier.fillMaxWidth().padding(vertical = 6.dp).clip(RoundedCornerShape(8.dp)).border(1.dp, MaterialTheme.colorScheme.outlineVariant, RoundedCornerShape(8.dp)).clickable { act.edit() }.padding(12.dp), Arrangement.SpaceBetween) {
        Text(what, Modifier.weight(1f), style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
        Text("Open", style = MaterialTheme.typography.bodyMedium.copy(fontWeight = FontWeight.SemiBold), color = MaterialTheme.colorScheme.primary)
    }
}

private val PICTURES = setOf("png", "jpg", "jpeg", "gif", "webp", "bmp", "avif")

@Composable
private fun Picture(b: Block.Embed) {
    val act = LocalNote.current
    val web = b.target.contains("://")
    if (web || b.target.substringBefore('#').substringAfterLast('.').lowercase() !in PICTURES) {
        Row(Modifier.fillMaxWidth().padding(vertical = 6.dp).clip(RoundedCornerShape(8.dp)).border(1.dp, MaterialTheme.colorScheme.outlineVariant, RoundedCornerShape(8.dp)).clickable { act.follow(b.target, !web) }.padding(12.dp)) {
            Text(shownName(b.target), color = MaterialTheme.colorScheme.primary, style = MaterialTheme.typography.bodyMedium)
        }
        return
    }
    val image by produceState<Result<ImageBitmap?>?>(null, b.target) {
        value = runCatching { withContext(Dispatchers.IO) { act.picture(b.target)?.let(::smaller) } }
    }
    val got = image?.getOrNull()
    when {
        got != null -> Image(got, b.label.ifEmpty { shownName(b.target) }, Modifier.fillMaxWidth().padding(vertical = 8.dp).clip(RoundedCornerShape(6.dp)), contentScale = ContentScale.FillWidth)
        image == null -> Box(Modifier.fillMaxWidth().padding(vertical = 8.dp).height(160.dp).clip(RoundedCornerShape(6.dp)).background(MaterialTheme.colorScheme.surfaceContainer))
        else -> Text("Picture not found: ${b.target}", Modifier.padding(vertical = 6.dp), style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
    }
}

/** A photo at a phone's size: a 12-megapixel one is 48 MB as it is. */
internal fun smaller(bytes: ByteArray): ImageBitmap? {
    val o = BitmapFactory.Options().apply { inJustDecodeBounds = true }
    BitmapFactory.decodeByteArray(bytes, 0, bytes.size, o)
    var by = 1
    while (o.outWidth / (by * 2) >= 1200) by *= 2
    return BitmapFactory.decodeByteArray(bytes, 0, bytes.size, BitmapFactory.Options().apply { inSampleSize = by })?.asImageBitmap()
}
