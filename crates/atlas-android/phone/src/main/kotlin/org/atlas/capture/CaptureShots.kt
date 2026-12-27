package org.atlas.capture

import android.content.Context
import android.net.Uri
import org.atlas.phone.Picture
import java.io.File
import java.time.LocalDateTime
import java.time.format.DateTimeFormatter

/** Photos and pictures for the box, through the first app's own provider and copies. */
object CaptureShots {
    /** Where the camera app writes. */
    fun place(c: Context): Uri { PhotoProvider.file(c).delete(); return PhotoProvider.uri(c) }

    /** The photo just taken, under a name of its own; null when there is none. */
    fun taken(c: Context): Picture? {
        val shot = PhotoProvider.file(c)
        if (shot.length() == 0L) return null
        val to = File(File(c.cacheDir, "shared").apply { mkdirs() }, "Photo ${LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HHmmss"))}.jpg")
        return if (shot.renameTo(to)) Picture(to, Catching.small(to)) else null
    }
    fun copy(c: Context, u: Uri, names: MutableSet<String>): Picture? = CaptureIn.copy(c, u, names)?.let { Picture(it, Catching.small(it)) }
}
