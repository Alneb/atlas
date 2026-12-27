package org.atlas.capture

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
 *  drawing back as an Excalidraw file, which goes with the capture as any file does; `failed` says why it could not. */
@Composable
fun Sketch(done: (Picture) -> Unit, failed: (String) -> Unit, cancel: () -> Unit) {
    val context = LocalContext.current
    var empty by remember { mutableStateOf(true) }
    var erasing by remember { mutableStateOf(false) }
    val pen = remember { PenView(context, Look(context).eink).also { p -> p.onChange = Runnable { empty = p.isEmpty() } } }
    BackHandler { cancel() }
    Surface(Modifier.fillMaxSize(), color = MaterialTheme.colorScheme.surface) {
        Column(Modifier.windowInsetsPadding(WindowInsets.safeDrawing)) {
            Bar("Drawing", cancel) {
                TextButton({ erasing = !erasing; pen.eraser(erasing) }) { Text(if (erasing) "Pen" else "Erase") }
                TextButton({ pen.undo() }, enabled = !empty) { Text("Undo") }
                TextButton({ runCatching { kept(context, pen) }.fold(done) { failed("The drawing could not be kept: ${it.message}") } }, enabled = !empty) { Text("Done") }
            }
            val edge = RoundedCornerShape(12.dp)
            Box(Modifier.weight(1f).padding(12.dp).border(1.dp, MaterialTheme.colorScheme.outlineVariant, edge).clip(edge)) { AndroidView({ pen }, Modifier.fillMaxSize()) }
        }
    }
}

private fun kept(c: Context, pen: PenView): Picture {
    val f = File(c.cacheDir, "drawing-${LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd-HHmmss"))}.excalidraw")
    f.writeText(pen.toExcalidraw())
    return Picture(f, pen.thumbnail(240))
}
