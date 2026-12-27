package org.atlas.phone

/** The capture box's words: what is typed made into the text the core is given. No screen, no core: tested alone. */

/** What the box was opened over, or was given by a share: a page, a video. `sure`: taken without asking; else offered. */
data class Thing(val markdown: String, val title: String, val from: String, val sure: Boolean = true)

private val LINK = Regex("""^\[(.+)]\((https?://\S+)\)$""", RegexOption.DOT_MATCHES_ALL)
private val ADDRESS = Regex("""^https?://\S+$""")

/** A text that is one link and nothing else, as the thing it links to; null when it says more. */
fun thingOf(text: String, sure: Boolean = true, at: Int = 0): Thing? {
    val t = text.trim()
    val link = LINK.find(t)
    val url = link?.groupValues?.get(2) ?: t.takeIf { ADDRESS.matches(it) } ?: return null
    val host = url.substringAfter("://").substringBefore('/').substringBefore('?').removePrefix("www.").removePrefix("m.")
    val video = host == "youtube.com" || host == "youtu.be"
    val here = if (video && at > 0 && !Regex("[?&#]t=").containsMatchIn(url)) url + (if ('?' in url) "&" else "?") + "t=${at}s" else url
    val title = link?.groupValues?.get(1)?.trim() ?: url.substringAfter("://").removePrefix("www.").trimEnd('/')
    return Thing(if (link != null) "[$title]($here)" else here, title, (if (video) "YouTube" else host) + (if (here != url) ", at ${clock(at)}" else ""), sure)
}

fun clock(seconds: Int): String = if (seconds >= 3600) "%d:%02d:%02d".format(java.util.Locale.ROOT, seconds / 3600, seconds / 60 % 60, seconds % 60) else "%d:%02d".format(java.util.Locale.ROOT, seconds / 60, seconds % 60)

private const val DAYS = "today|tomorrow|monday|tuesday|wednesday|thursday|friday|saturday|sunday"
private val DAY = Regex("""(?<![@\w])(?:(?:on|by|for) )?($DAYS)\b[.,;]?""", RegexOption.IGNORE_CASE)
private val DEED = Regex("""^(call|buy|send|write|ask|pay|read|email|book|fix|bring|order|return|check|print|cancel|renew|finish|reply|answer)\b""", RegexOption.IGNORE_CASE)
/** The core's own beginnings of a to-do (capture.rs `starts_as_task`). */
private val TASK = Regex("""^\s*(?:[-*+]\s*)?(?:\[ ?] |todo:? |t: )""", RegexOption.IGNORE_CASE)

/** The day a text names in plain words. */
fun dayIn(text: String): String? = DAY.find(text)?.groupValues?.get(1)?.lowercase()
fun soundsLikeTask(text: String) = dayIn(text) != null || DEED.containsMatchIn(text.trim())

/** The text as a to-do in the core's short form, its day as the `@day` the core reads as due. */
fun asTask(text: String): String {
    val t = text.trim()
    return (if (TASK.containsMatchIn(t)) "" else "[] ") + DAY.find(t)?.let { t.replaceRange(it.range, "@" + it.groupValues[1].lowercase()) }.let { it ?: t }
}

/** What is sent: the words, then the thing they are about. */
fun composed(text: String, task: Boolean, thing: Thing?): String =
    listOfNotNull(if (task && (text.isNotBlank() || thing != null)) asTask(text) else text.trim(), thing?.markdown).filter { it.isNotEmpty() }.joinToString(" ")

/** A name being typed at the caret: `[[Gree` or `#phy`. */
data class Naming(val from: Int, val to: Int, val typed: String, val note: Boolean)

fun namingAt(text: String, caret: Int): Naming? {
    val before = text.take(caret)
    val open = before.lastIndexOf("[[")
    if (open >= 0 && before.indexOf("]]", open) < 0 && '\n' !in before.substring(open)) return Naming(open, caret, before.substring(open + 2), true)
    val tag = Regex("""(?:^|\s)#([\p{L}\p{N}_/-]*)$""").find(before) ?: return null
    return Naming(caret - tag.groupValues[1].length - 1, caret, tag.groupValues[1], false)
}

/** The names that fit, those that begin with the words first. */
fun fitting(typed: String, names: List<String>, most: Int): List<String> {
    val want = typed.trim().lowercase()
    if (want.isEmpty()) return names.take(most)
    return names.filter { shownName(it).lowercase().contains(want) }.sortedBy { !shownName(it).lowercase().startsWith(want) }.take(most)
}
