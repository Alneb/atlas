package org.atlas.phone

/** A note's Markdown as blocks the reader draws (NoteText.kt). Plain text in, plain data out: tested on the build
 *  machine. What it does not know (a plugin's block, raw HTML) comes out as [Block.Other], shown as such and opened in
 *  the editor: never dropped. Lines are the file's own, from 1: a task is ticked by its line. */
sealed interface Block {
    data class Heading(val level: Int, val text: String) : Block
    data class Paragraph(val text: String) : Block
    /** One item of a list; `mark` its number or null for a bullet, `task` null for a plain item. */
    data class Item(val depth: Int, val mark: String?, val task: Boolean?, val text: String, val line: Int) : Block
    data class Quote(val blocks: List<Block>) : Block
    data class Callout(val kind: String, val title: String, val blocks: List<Block>) : Block
    data class Code(val language: String, val text: String) : Block
    data class Formula(val tex: String) : Block
    data class Table(val head: List<String>, val rows: List<List<String>>) : Block
    /** A picture or a file put in the note: `![[plot.png]]`, `![…](…)`. */
    data class Embed(val target: String, val label: String) : Block
    /** Parts only the editor draws, one after another. */
    data class Other(val names: List<String>) : Block
    /** A block the phone draws from the note's properties (Views.kt). */
    data class View(val type: String) : Block
    data object Rule : Block
}

/** Where in a note a link, a search or a task points. */
sealed interface Spot {
    data class Line(val line: Int) : Spot
    /** What follows `#` in a link: a heading, or a marked block (`^id`). */
    data class Part(val name: String) : Spot
}

/** A note taken apart: its properties as written (name to values), its blocks, the file's line each begins at and the
 *  lines of the marked ones (`^id`). */
data class Note(val properties: List<Pair<String, List<String>>>, val blocks: List<Block>, val lines: List<Int> = emptyList(), val marked: Map<String, Int> = emptyMap(), val source: List<String> = emptyList()) {
    /** The block a spot is in; null when the note has no such place (or it is in the properties). */
    fun blockAt(spot: Spot): Int? = when (spot) {
        is Spot.Line -> lines.indexOfLast { it <= spot.line }.takeIf { it >= 0 }
        is Spot.Part -> if (spot.name.startsWith("^")) marked[spot.name.drop(1).lowercase()]?.let { blockAt(Spot.Line(it)) } else {
            // `#Chapter#Section`: the last one named; Obsidian leaves out what a link cannot hold
            val want = headingKey(spot.name.substringAfterLast('#'))
            blocks.indexOfFirst { it is Block.Heading && headingKey(plain(it.text)) == want }.takeIf { it >= 0 }
        }
    }
}
private fun headingKey(s: String) = s.lowercase().replace(Regex("""[\[\]|#^:]"""), " ").replace(Regex("""\s+"""), " ").trim()

/** What a link asks for inside its file: `[[note#Part]]`; null for the whole. */
fun spotOf(target: String): Spot? = target.substringAfter('#', "").trim().takeIf { it.isNotEmpty() }?.let { Spot.Part(it) }

/** Fences Atlas draws itself on the desktop: named here, opened there. */
private val CODE_ONLY = Regex("""^[A-Za-z0-9+#_.-]*$""")
private val HEADING = Regex("""^(#{1,6})\s+(.*?)\s*#*$""")
private val ITEM = Regex("""^(\s*)([-*+]|\d+[.)])\s+(.*)$""")
private val TASK = Regex("""^\[(.)]\s+(.*)$""")
private val FENCE = Regex("""^\s*(`{3,}|~{3,})\s*(.*)$""")
private val VIEW_TYPE = Regex("""^type:\s*["']?([\w.-]+)""")
private val RULE = Regex("""^\s*([-*_])(\s*\1){2,}\s*$""")
private val CALLOUT = Regex("""^\[!([\w-]+)][+-]?\s*(.*)$""")
private val WIKI_EMBED = Regex("""^!\[\[([^\]]+)]]$""")
private val MD_EMBED = Regex("""^!\[([^\]]*)]\(<?([^)>]+)>?\)$""")
private val BLOCK_ID = Regex("""\s+\^[A-Za-z0-9-]+$""")
private val MARK = Regex("""(?:^|\s)\^([A-Za-z0-9-]+)\s*$""")
private val MARK_ALONE = Regex("""^\^[A-Za-z0-9-]+$""")
private val TABLE_RULE = Regex("""^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$""")

fun readNote(text: String): Note {
    val lines = text.replace("\r\n", "\n").split("\n")
    val end = if (lines.firstOrNull()?.trimEnd() != "---") 0 else (1 until lines.size).firstOrNull { lines[it].trimEnd() == "---" } ?: 0
    val body = if (end == 0) lines else lines.subList(end + 1, lines.size)
    val first = if (end == 0) 1 else end + 2
    val placed = placed(body, first)
    val marked = body.withIndex().mapNotNull { (i, l) -> MARK.find(l)?.let { it.groupValues[1].lowercase() to first + i } }.toMap()
    return Note(if (end == 0) emptyList() else properties(lines.subList(1, end)), placed.map { it.second }, placed.map { it.first }, marked, lines)
}

/** The simple half of YAML notes use: `key: value`, `key: [a, b]` and a list under a key. */
private fun properties(lines: List<String>): List<Pair<String, List<String>>> {
    val out = mutableListOf<Pair<String, MutableList<String>>>()
    fun clean(s: String) = s.trim().removeSurrounding("\"").removeSurrounding("'")
    for (l in lines) {
        val item = Regex("""^\s*-\s+(.*)$""").find(l)
        if (item != null) { out.lastOrNull()?.second?.add(clean(item.groupValues[1])); continue }
        val m = Regex("""^([^\s:#][^:]*):\s*(.*)$""").find(l) ?: continue
        val v = m.groupValues[2].trim()
        val values = if (v.startsWith("[") && v.endsWith("]") && !v.startsWith("[[")) v.drop(1).dropLast(1).split(",").map(::clean).filter { it.isNotEmpty() }
            else listOf(clean(v)).filter { it.isNotEmpty() }
        out.add(m.groupValues[1].trim() to values.toMutableList())
    }
    return out.filter { it.second.isNotEmpty() }
}

private fun cells(line: String): List<String> {
    // a bar inside `code`, $math$ or [[a|b]] or written \| does not split
    val out = mutableListOf<String>(); val cell = StringBuilder()
    var code = false; var math = false; var link = 0; var i = 0
    val s = line.trim().removePrefix("|").let { if (it.endsWith("|") && !it.endsWith("\\|")) it.dropLast(1) else it }
    while (i < s.length) {
        val c = s[i]
        when {
            c == '\\' && i + 1 < s.length && s[i + 1] == '|' -> { cell.append('|'); i++ }
            c == '|' && !code && !math && link == 0 -> { out.add(cell.toString().trim()); cell.clear() }
            else -> {
                if (c == '`') code = !code
                if (c == '$' && !code) math = !math
                if (s.startsWith("[[", i)) link++
                if (s.startsWith("]]", i) && link > 0) link--
                cell.append(c)
            }
        }
        i++
    }
    out.add(cell.toString().trim())
    return out
}

private fun blocks(lines: List<String>, first: Int): List<Block> = placed(lines, first).map { it.second }

/** The blocks of `lines`, each with the line it begins at; `first`: the file's number of the first of them. */
private fun placed(lines: List<String>, first: Int): List<Pair<Int, Block>> {
    val out = mutableListOf<Pair<Int, Block>>()
    val para = StringBuilder()
    var paraAt = 0
    fun flush() {
        val t = para.toString().trim(); para.clear()
        if (t.isEmpty()) return
        val wiki = WIKI_EMBED.find(t); val md = MD_EMBED.find(t)
        out.add(first + paraAt to when {
            wiki != null -> wiki.groupValues[1].split("|").let { Block.Embed(it[0], it.getOrElse(1) { "" }) }
            md != null -> Block.Embed(md.groupValues[2], md.groupValues[1])
            else -> Block.Paragraph(t.replace(BLOCK_ID, ""))
        })
    }
    var i = 0
    while (i < lines.size) {
        val l = lines[i]
        val fence = FENCE.find(l)
        if (fence != null) {
            flush()
            var from = first + i
            val mark = fence.groupValues[1]; val info = fence.groupValues[2].trim()
            val body = mutableListOf<String>(); i++
            while (i < lines.size && !(lines[i].trim().startsWith(mark) && lines[i].trim().all { it == mark[0] })) body.add(lines[i++])
            i++
            val lang = info.substringBefore(' ').trim('{', '}', '.')
            val block = when {
                lang == "math" || lang == "latex" -> Block.Formula(body.joinToString("\n"))
                lang in ATLAS_BLOCKS || !CODE_ONLY.matches(lang) -> {
                    val type = body.firstNotNullOfOrNull { VIEW_TYPE.find(it) }?.groupValues?.get(1) ?: lang
                    if (type in OWN_VIEWS) Block.View(type) else Block.Other((out.lastOrNull()?.second as? Block.Other)?.let { from = out.removeAt(out.lastIndex).first; it.names }.orEmpty() + type)
                }
                else -> Block.Code(lang, body.joinToString("\n"))
            }
            out.add(from to block)
            continue
        }
        val t = l.trim()
        if (t.startsWith("$$")) {
            flush()
            val from = first + i
            val body = StringBuilder(t.removePrefix("$$"))
            while (!body.contains("$$") && i + 1 < lines.size) { i++; body.append('\n').append(lines[i]) }
            val whole = body.toString()
            val close = whole.indexOf("$$")
            out.add(from to Block.Formula((if (close >= 0) whole.substring(0, close) else whole).trim()))
            if (close >= 0) { paraAt = i; para.append(whole.substring(close + 2).trim()) } // what follows it on the line
            i++; continue
        }
        if (t.isEmpty() || MARK_ALONE.matches(t)) { flush(); i++; continue } // `^id` under a table marks it
        if (t.startsWith("<!--")) { // the same in HTML; one that is never closed is shown, not the rest of the note hidden
            val close = (i until lines.size).firstOrNull { "-->" in lines[it] }
            if (close != null && lines[close].trimEnd().endsWith("-->")) { flush(); i = close + 1; continue }
        }
        if (t.startsWith("%%")) { // a comment: to its end, not shown
            flush()
            if (!(t.length > 2 && t.endsWith("%%"))) { i++; while (i < lines.size && !lines[i].trim().endsWith("%%")) i++ }
            i++; continue
        }
        val h = HEADING.find(l)
        if (h != null) { flush(); out.add(first + i to Block.Heading(h.groupValues[1].length, h.groupValues[2].replace(BLOCK_ID, ""))); i++; continue }
        if (RULE.matches(l)) { flush(); out.add(first + i to Block.Rule); i++; continue }
        if (t.startsWith(">")) {
            flush()
            val from = i; val inner = mutableListOf<String>()
            while (i < lines.size && lines[i].trimStart().startsWith(">")) { inner.add(lines[i].trimStart().removePrefix(">").removePrefix(" ")); i++ }
            val c = CALLOUT.find(inner[0])
            if (c != null) out.add(first + from to Block.Callout(c.groupValues[1].lowercase(), c.groupValues[2], blocks(inner.drop(1), first + from + 1)))
            else out.add(first + from to Block.Quote(blocks(inner, first + from)))
            continue
        }
        if (t.contains('|') && i + 1 < lines.size && lines[i + 1].contains('-') && TABLE_RULE.matches(lines[i + 1])) {
            flush()
            val from = first + i
            val head = cells(l); i += 2
            val rows = mutableListOf<List<String>>()
            while (i < lines.size && lines[i].isNotBlank() && lines[i].contains('|')) { val r = cells(lines[i]); rows.add(List(head.size) { r.getOrElse(it) { "" } }); i++ }
            out.add(from to Block.Table(head, rows)); continue
        }
        val item = ITEM.find(l)
        if (item != null) {
            flush()
            val at = first + i
            val depth = item.groupValues[1].replace("\t", "    ").length / 2
            val mark = item.groupValues[2].takeIf { it[0].isDigit() }
            val task = TASK.find(item.groupValues[3])
            val body = StringBuilder(task?.groupValues?.get(2) ?: item.groupValues[3])
            // its next lines, written under it without a mark of their own
            while (i + 1 < lines.size && lines[i + 1].startsWith("  ") && lines[i + 1].isNotBlank() && ITEM.find(lines[i + 1]) == null && FENCE.find(lines[i + 1]) == null && !lines[i + 1].trim().startsWith("$$")) { i++; body.append(' ').append(lines[i].trim()) }
            out.add(at to Block.Item(depth, mark, task?.let { it.groupValues[1] != " " }, body.toString().replace(BLOCK_ID, ""), at))
            i++; continue
        }
        // each embed on a line of its own is a block of its own
        if (WIKI_EMBED.matches(t) || MD_EMBED.matches(t)) { flush(); paraAt = i; para.append(t); flush(); i++; continue }
        if (para.isEmpty()) paraAt = i
        else para.append(if (lines[i - 1].endsWith("  ")) "\n" else " ")
        para.append(t); i++
    }
    flush()
    return out
}

val ATLAS_BLOCKS = setOf("atlas", "view", "tasks", "list", "table", "base", "query", "dataview", "calendar", "chart", "mermaid", "tikz", "pdf-marks", "library", "agenda", "properties")

/** A piece of a line of text, as the reader draws it. */
// The Tasks plugin's fields, as ui/src/lib/task-fields.ts reads them.
private val FIELD = Regex("""\s*(?:(📅|📆|🗓|⏳|⌛|🛫|➕|✅)\uFE0F?\s*(\d{4}-\d{2}-\d{2})|(🔺|⏫|🔼|🔽|⏬)\uFE0F?|🔁\uFE0F?\s*(every\b[^📅📆🗓⏳⌛🛫➕✅🔺⏫🔼🔽⏬#\n]*))""")
private val FIELD_DAY = java.time.format.DateTimeFormatter.ofPattern("d MMM", java.util.Locale.ENGLISH)

/** A task's words, and its fields said in words under them: "Due 25 Nov · Done 28 Nov". */
fun taskParts(text: String): Pair<String, String> {
    val said = FIELD.findAll(text).mapNotNull { m ->
        val (mark, day, priority, rule) = m.destructured
        when {
            day.isNotEmpty() -> runCatching { java.time.LocalDate.parse(day).format(FIELD_DAY) }.getOrDefault(day).let {
                when (mark) { "✅" -> "Done $it"; "⏳", "⌛" -> "Planned $it"; "🛫" -> "Starts $it"; "➕" -> null; else -> "Due $it" }
            }
            rule.isNotEmpty() -> rule.trim().replaceFirstChar { it.uppercase() }
            else -> when (priority) { "🔺", "⏫" -> "Important"; "🔽", "⏬" -> "Can wait"; else -> null }
        }
    }.toList()
    return FIELD.replace(text, "").trim() to said.joinToString(" · ")
}

sealed interface Span {
    data class Text(val text: String, val bold: Boolean = false, val italic: Boolean = false, val struck: Boolean = false, val marked: Boolean = false) : Span
    data class Code(val text: String) : Span
    data class Math(val tex: String) : Span
    /** `to`: a note's name (`wiki`) or an address. */
    data class Link(val text: String, val to: String, val wiki: Boolean) : Span
    data class Tag(val text: String) : Span
}

private val INLINE = Regex(
    """(?<code>`+)(?<codeText>.+?)\k<code>|\$\$(?<dmath>.+?)\$\$|\$(?<math>(?![\s$])(?:\\.|[^$\\])*?(?<!\s))\$(?!\d)|!?\[\[(?<wiki>[^\]]+)]]|!?\[(?<label>(?:[^\[\]]|\[[^\]]*])*)]\(<?(?<url>[^)\s>]+)>?(?:\s+"[^"]*")?\)|(?<bare>https?://[^\s<>)\]]+)|(?<bi>\*\*\*)(?<biText>.+?)\*\*\*|(?<b>\*\*|__)(?<bText>.+?)\k<b>|(?<strike>~~)(?<strikeText>.+?)~~|(?<mark>==)(?<markText>.+?)==|(?<![\w*])\*(?<i>(?![\s*]).+?(?<![\s*]))\*(?!\*)|(?<![\w_])_(?<u>(?![\s_]).+?(?<![\s_]))_(?![\w_])|(?<![\w/&])#(?<tag>[\p{L}_][\p{L}\p{N}_/-]*)|\\(?<esc>[\\`*_{}\[\]()#+.!$~=|-])""",
)

fun spans(text: String, like: Span.Text = Span.Text("")): List<Span> {
    val out = mutableListOf<Span>()
    fun plain(s: String) { if (s.isNotEmpty()) out.add(like.copy(text = s)) }
    var at = 0
    for (m in INLINE.findAll(text)) {
        if (m.range.first < at) continue
        plain(text.substring(at, m.range.first))
        at = m.range.last + 1
        val g = m.groups
        fun of(name: String) = g[name]?.value
        when {
            of("codeText") != null -> out.add(Span.Code(of("codeText")!!.trim()))
            of("dmath") != null -> out.add(Span.Math(of("dmath")!!.trim()))
            of("math") != null -> out.add(Span.Math(of("math")!!))
            of("wiki") != null -> of("wiki")!!.split("|", limit = 2).let { out.add(Span.Link(it.getOrElse(1) { _ -> shownName(it[0]) }, it[0].trim(), true)) }
            of("url") != null -> out.add(Span.Link(of("label")!!, of("url")!!, !of("url")!!.contains("://") && !of("url")!!.startsWith("mailto:")))
            of("bare") != null -> of("bare")!!.trimEnd('.', ',', ';', ':').let { out.add(Span.Link(it, it, false)); plain(of("bare")!!.drop(it.length)) }
            of("biText") != null -> out.addAll(spans(of("biText")!!, like.copy(bold = true, italic = true)))
            of("bText") != null -> out.addAll(spans(of("bText")!!, like.copy(bold = true)))
            of("strikeText") != null -> out.addAll(spans(of("strikeText")!!, like.copy(struck = true)))
            of("markText") != null -> out.addAll(spans(of("markText")!!, like.copy(marked = true)))
            of("i") != null -> out.addAll(spans(of("i")!!, like.copy(italic = true)))
            of("u") != null -> out.addAll(spans(of("u")!!, like.copy(italic = true)))
            of("tag") != null -> out.add(Span.Tag("#" + of("tag")!!))
            of("esc") != null -> plain(of("esc")!!)
        }
    }
    plain(text.substring(at))
    return out
}

/** A link's or a file's name as shown: without its folders, `.md` and what follows `#` alone. */
fun shownName(target: String): String {
    val file = target.substringBefore('#').substringAfterLast('/').removeSuffix(".md")
    val part = target.substringAfter('#', "")
    return if (file.isEmpty()) part else if (part.isEmpty()) file else "$file › ${part.removePrefix("^")}"
}

/** The file a link names among the vault's: its path, else the shortest path of that name. */
fun resolve(target: String, files: Collection<String>): String? {
    val t = java.net.URLDecoder.decode(target.substringBefore('#').trim().replace("+", "%2B").replace(Regex("%(?![0-9A-Fa-f]{2})"), "%25"), "UTF-8").removePrefix("./").trim('/')
    if (t.isEmpty()) return null
    val want = setOf(t.lowercase(), t.lowercase() + ".md")
    files.firstOrNull { it.lowercase() in want }?.let { return it }
    return files.filter { f -> f.lowercase().let { l -> want.any { l.endsWith("/$it") } } }.minByOrNull { it.length }
}
