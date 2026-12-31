package org.atlas.phone

import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.graphics.vector.addPathNodes
import androidx.compose.ui.unit.dp

/** The app's icons: strokes on a 24-unit square, as the desktop's. */
object Icons {
    private fun icon(name: String, d: String) = ImageVector.Builder(name, 24.dp, 24.dp, 24f, 24f).addPath(
        addPathNodes(d), stroke = SolidColor(Color.Black), strokeLineWidth = 1.8f, strokeLineCap = StrokeCap.Round, strokeLineJoin = StrokeJoin.Round,
    ).build()

    val Today = icon("today", "M12 7v5l3 2 M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18")
    val Notes = icon("notes", "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z")
    val Search = icon("search", "M11 4a7 7 0 1 0 0 14a7 7 0 1 0 0-14 M20 20l-4-4")
    val Calendar = icon("calendar", "M5 5h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z M3 10h18 M8 3v4 M16 3v4")
    val Back = icon("back", "M19 12H5 M11 6l-6 6l6 6")
    val Edit = icon("edit", "M4 20h4L19 9l-4-4L4 16z M13 7l4 4")
    val File = icon("file", "M6 3h8l5 5v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z M14 3v5h5")
    val Folder = Notes
    val Project = icon("project", "M4 5h6v6H4z M14 5h6v6h-6z M4 15h6v4H4z M14 15h6v4h-6z")
    val Next = icon("next", "M9 6l6 6l-6 6")
    val Before = icon("before", "M15 6l-6 6l6 6")
    val Check = icon("check", "M5 12.5l4.5 4.5L19 7.5")
    val Vault = icon("vault", "M4 7l8-4l8 4l-8 4z M4 12l8 4l8-4 M4 17l8 4l8-4")
    val Sync = icon("sync", "M20 11a8 8 0 0 0-14-4.5L4 9 M4 4v5h5 M4 13a8 8 0 0 0 14 4.5L20 15 M20 20v-5h-5")
    val Settings = icon("settings", "M4 7h9 M17 7h3 M15 5v4 M4 17h3 M11 17h9 M9 15v4")
    val Speak = icon("speak", "M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z M5.5 11.5a6.5 6.5 0 0 0 13 0 M12 18v3")
    val Task = icon("task", "M8 4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4z M8.5 12l2.5 2.5L15.5 9.5")
    val Plus = icon("plus", "M12 5v14 M5 12h14")
    val Page = icon("page", "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18 M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18")
    val Play = icon("play", "M4 6h16v12H4z M10 9.5v5l4-2.5z")
    val Bell = icon("bell", "M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z M10 21h4")
    val Start = icon("start", "M8 5.5v13l10.5-6.5z")
    val Pause = icon("pause", "M9 5.5v13 M15 5.5v13")
    val More = icon("more", "M12 5.5v.01 M12 12v.01 M12 18.5v.01")
    val Mail = icon("mail", "M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z M3.5 7.5l8.5 6l8.5-6")
    val Star = icon("star", "M12 4l2.500 5.200l5.700.800l-4.100 4l1 5.700l-5.100-2.700l-5.100 2.700l1-5.700l-4.100-4l5.700-.800z")
    val Archive = icon("archive", "M4 5h16v4H4z M5.500 9v10h13V9 M10 13h4")
    val Trash = icon("trash", "M5 7h14 M9.500 7V4.500h5V7 M7 7l.800 12.500h8.400L17 7 M10.500 11v5 M13.500 11v5")
    val Clip = icon("clip", "M19 11.500l-7.200 7.200a4.200 4.200 0 0 1-6-6l7.700-7.700a2.800 2.800 0 0 1 4 4l-7.500 7.500a1.400 1.400 0 0 1-2-2l6.800-6.800")
    val Chart = icon("chart", "M4 4v16h16 M9 16v-5 M13.5 16V7 M18 16v-8")
    val Grid = icon("grid", "M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z")
    val Server = icon("server", "M4 4h16v6H4z M4 14h16v6H4z M8 7v.01 M8 17v.01")
    val Image = icon("image", "M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z M9 8.2a1.3 1.3 0 1 0 0 2.6a1.3 1.3 0 1 0 0-2.6 M4.5 18l5.5-5l3 2.5l3-3l4 4")
    val Headphones = icon("headphones", "M4 15v-3a8 8 0 0 1 16 0v3 M4 14h3v6H5.5A1.5 1.5 0 0 1 4 18.5z M20 14h-3v6h1.5a1.5 1.5 0 0 0 1.5-1.5z")
    val Book = icon("book", "M12 6.5C10 5 7 4.500 3.500 4.500V18c3.500 0 6.500.5 8.500 2c2-1.500 5-2 8.500-2V4.500C17 4.500 14 5 12 6.500z M12 6.500V20")
    /** A plugin's icon by the name its manifest gives. */
    fun named(name: String): ImageVector = when (name) {
        "mail" -> Mail; "chart" -> Chart; "grid" -> Grid; "server" -> Server; "image" -> Image; "headphones", "music" -> Headphones; "globe" -> Page; "calendar" -> Calendar; "file", "book", "library", "pages" -> Book; "file-text" -> File; "play", "film" -> Play
        else -> Grid
    }

    val Close = icon("close", "M6 6l12 12 M18 6L6 18")
}
