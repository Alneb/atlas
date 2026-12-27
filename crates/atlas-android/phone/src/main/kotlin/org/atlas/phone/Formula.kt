package org.atlas.phone

import android.graphics.Bitmap
import android.graphics.Canvas
import android.util.LruCache
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.asImageBitmap
import org.scilab.forge.jlatexmath.NewCommandMacro
import ru.noties.jlatexmath.JLatexMathDrawable

/** LaTeX as pictures, drawn on the phone. Slow the first time (milliseconds each): off the main thread, then kept. */
object Formula {
    private data class Key(val tex: String, val size: Float, val color: Int)
    private val kept = LruCache<Key, Any>(600)
    private val FAILED = Any()

    /** Why the last formula that failed did. */
    @Volatile var why: Throwable? = null; private set

    /** The desktop's own commands (ui/src/lib/tex-portable.ts), and some of LaTeX's the library lacks. */
    private val COMMANDS = listOf(
        Triple("R", 0, """\mathbb{R}"""), Triple("C", 0, """\mathbb{C}"""), Triple("N", 0, """\mathbb{N}"""), Triple("Z", 0, """\mathbb{Z}"""), Triple("Tr", 0, """\mathrm{Tr}"""),
        Triple("ket", 1, """\left|#1\right\rangle"""), Triple("bra", 1, """\left\langle #1\right|"""), Triple("braket", 1, """\left\langle #1\right\rangle"""),
        Triple("lvert", 0, "|"), Triple("rvert", 0, "|"), Triple("lVert", 0, """\|"""), Triple("rVert", 0, """\|"""),
    )
    private val taught by lazy { for ((name, args, body) in COMMANDS) runCatching { NewCommandMacro.addNewCommand(name, body, args) } }

    private val UNSEEN = Regex("""\\(label|tag\*?|notag|nonumber)(\{[^}]*\})?""")
    private val BOLD = Regex("""\\bm(?![a-zA-Z])""")
    private val FRAC = Regex("""\\[dt]frac""")
    private val SCRIPT = Regex("""\\(pazocal|mathscr)(?![a-zA-Z])""")
    private val STRUCK = Regex("""\\[bx]?cancel(?![a-zA-Z])""")
    private val SPACE = Regex("""\\space(?![a-zA-Z])""")
    private val WHOLE = Regex("""\\(begin|end)\{(equation|displaymath|math)\*?\}""")
    private val LINES = Regex("""\\(begin|end)\{(alignat\*?\}(\{\d+\})?|(align|gather|gathered|eqnarray|multline|split|flalign)\*?\})""")
    private val COLUMN = Regex("""(?<!\\)&""")

    /** A formula as notes write it, in the words the library knows: numbers and names of equations left out, every way of
     *  writing several lines as `aligned`, and lines or `&` with nothing around them put in one, as the desktop does. */
    internal fun spelled(tex: String): String {
        val t = tex.replace(UNSEEN, "").replace("\\operatorname*", "\\operatorname").replace("\\operatorname", "\\mathrm")
            .replace(BOLD) { "\\boldsymbol" }.replace(FRAC) { "\\frac" }.replace(SCRIPT) { "\\mathcal" }.replace(STRUCK, "").replace(SPACE) { "\\ " }.replace("μ", "\\mu ")
            .replace(WHOLE, "").replace(LINES) { "\\${it.groupValues[1]}{aligned}" }.trim()
        return if ("\\begin{" !in t && ("\\\\" in t || COLUMN.containsMatchIn(t))) "\\begin{aligned}$t\\end{aligned}" else t
    }

    /** The formula at this text size (px), or null when it cannot be read: its source is shown then. */
    fun draw(tex: String, size: Float, color: Int): ImageBitmap? {
        val key = Key(tex, size, color)
        kept.get(key)?.let { return it as? ImageBitmap }
        val made = try {
            taught
            val d = JLatexMathDrawable.builder(spelled(tex)).textSize(size).color(color).build()
            val b = Bitmap.createBitmap(d.intrinsicWidth.coerceIn(1, 6000), d.intrinsicHeight.coerceIn(1, 4000), Bitmap.Config.ARGB_8888)
            d.setBounds(0, 0, b.width, b.height)
            d.draw(Canvas(b))
            b.asImageBitmap()
        } catch (e: Exception) { why = e; null } catch (e: LinkageError) { why = e; null }
        kept.put(key, made ?: FAILED)
        return made
    }
}
