package org.atlas.phone

import android.graphics.Bitmap
import android.graphics.Canvas
import android.util.LruCache
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.asImageBitmap
import ru.noties.jlatexmath.JLatexMathDrawable

/** LaTeX as pictures, drawn on the phone. Slow the first time (milliseconds each): off the main thread, then kept. */
object Formula {
    private data class Key(val tex: String, val size: Float, val color: Int)
    private val kept = LruCache<Key, Any>(600)
    private val FAILED = Any()

    /** What jlatexmath calls otherwise than the desktop's renderer. */
    private fun spelled(tex: String) = tex
        .replace("\\operatorname*", "\\operatorname").replace("\\operatorname", "\\mathrm")
        .replace("\\bm", "\\boldsymbol").replace("\\lvert", "|").replace("\\rvert", "|").replace("\\lVert", "\\|").replace("\\rVert", "\\|")
        .replace("\\dfrac", "\\frac").replace("\\tfrac", "\\frac")

    /** The formula at this text size (px), or null when it cannot be read: its source is shown then. */
    fun draw(tex: String, size: Float, color: Int): ImageBitmap? {
        val key = Key(tex, size, color)
        kept.get(key)?.let { return it as? ImageBitmap }
        val made = try {
            val d = JLatexMathDrawable.builder(spelled(tex)).textSize(size).color(color).build()
            val b = Bitmap.createBitmap(d.intrinsicWidth.coerceIn(1, 6000), d.intrinsicHeight.coerceIn(1, 4000), Bitmap.Config.ARGB_8888)
            d.setBounds(0, 0, b.width, b.height)
            d.draw(Canvas(b))
            b.asImageBitmap()
        } catch (e: Exception) { null } catch (e: LinkageError) { null }
        kept.put(key, made ?: FAILED)
        return made
    }
}
