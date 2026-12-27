package org.atlas.capture

import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.foundation.Image
import android.graphics.Paint
import android.graphics.Matrix
import android.graphics.Canvas
import android.graphics.BitmapFactory
import android.graphics.Bitmap
import android.content.Context
import androidx.activity.compose.BackHandler
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawing
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.TextButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.compose.ui.viewinterop.AndroidView
import org.atlas.phone.Bar
import org.atlas.phone.Picture
import java.io.File
import java.time.LocalDateTime
import java.time.format.DateTimeFormatter

/** A sheet of paper over the whole screen, for the capture box: the first app's pen canvas (PenView). Done hands the
 *  drawing back as an Excalidraw file, which goes with the capture as any file does; `failed` says why it could not.
 *  With `onto`, a picture drawn on: Done hands back a copy of it with the ink in it. */
@Composable
fun Sketch(done: (Picture) -> Unit, failed: (String) -> Unit, onto: File? = null, cancel: () -> Unit) {
    val context = LocalContext.current
    var empty by remember { mutableStateOf(true) }
    var erasing by remember { mutableStateOf(false) }
    val pen = remember { PenView(context, Look(context).eink).also { p -> p.onChange = Runnable { empty = p.isEmpty() }; if (onto != null) p.overPicture() } }
    val under = remember { onto?.let(::whole) }
    BackHandler { cancel() }
    Surface(Modifier.fillMaxSize(), color = MaterialTheme.colorScheme.surface) {
        Column(Modifier.windowInsetsPadding(WindowInsets.safeDrawing)) {
            Bar(if (onto == null) "Drawing" else "Draw on it", cancel) {
                TextButton({ erasing = !erasing; pen.eraser(erasing) }) { Text(if (erasing) "Pen" else "Erase") }
                TextButton({ pen.undo() }, enabled = !empty) { Text("Undo") }
                TextButton({ runCatching { if (under == null) kept(context, pen) else marked(context, under, pen) }.fold(done) { failed("The drawing could not be kept: ${it.message}") } }, enabled = !empty) { Text("Done") }
            }
            val edge = RoundedCornerShape(12.dp)
            Box(Modifier.weight(1f).padding(12.dp).border(1.dp, MaterialTheme.colorScheme.outlineVariant, edge).clip(edge)) {
                if (under != null) Image(under.asImageBitmap(), null, Modifier.fillMaxSize(), contentScale = ContentScale.Fit)
                AndroidView({ pen }, Modifier.fillMaxSize())
            }
        }
    }
}

private fun file(c: Context, what: String) = File(c.cacheDir, what.replace("*", LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd-HHmmss"))))

/** The picture at its own size, or halved until its longer side is at most 4000 pixels. */
private fun whole(f: File): Bitmap? {
    val size = BitmapFactory.Options().apply { inJustDecodeBounds = true }
    BitmapFactory.decodeFile(f.path, size)
    var step = 1
    while (maxOf(size.outWidth, size.outHeight) / step > 4000) step *= 2
    return BitmapFactory.decodeFile(f.path, BitmapFactory.Options().apply { inSampleSize = step })
}

/** The ink is in the view's pixels, the picture fitted in the middle of the view: brought back to the picture's own. */
private fun marked(c: Context, under: Bitmap, pen: PenView): Picture {
    val ink = pen.ink() ?: error("nothing was drawn")
    val scale = minOf(pen.width / under.width.toFloat(), pen.height / under.height.toFloat())
    val back = Matrix().apply { postTranslate((under.width * scale - pen.width) / 2, (under.height * scale - pen.height) / 2); postScale(1 / scale, 1 / scale) }
    val whole = under.copy(Bitmap.Config.ARGB_8888, true)
    Canvas(whole).drawBitmap(ink, back, Paint(Paint.FILTER_BITMAP_FLAG))
    val f = file(c, "marked-*.png")
    f.outputStream().use { whole.compress(Bitmap.CompressFormat.PNG, 100, it) }
    return Picture(f, Catching.small(f))
}

private fun kept(c: Context, pen: PenView): Picture {
    val f = file(c, "drawing-*.excalidraw")
    f.writeText(pen.toExcalidraw())
    return Picture(f, pen.thumbnail(240))
}
