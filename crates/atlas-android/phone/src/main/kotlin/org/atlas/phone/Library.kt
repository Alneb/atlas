package org.atlas.phone

import org.json.JSONArray
import org.json.JSONObject
import java.net.URL
import java.text.Normalizer

/** The vault's catalogued things, read as the Catalog plugin reads them (plugins/beta/catalog/main.js `librarySource`):
 *  its kinds say what a film or a book is, one query gives every note of them. Nothing is kept here but the notes. */
enum class Stage { WAITING, BEGUN, DONE }
data class Trait(val how: String, val name: String)
/** One thing. `rating` is out of 5; `scale` is what its note counts to. `kind` names its `Sort`, empty for a plain file. */
data class Held(val path: String, val title: String, val under: String = "", val library: String = "", val kind: String = "", val shelf: String = "", val stage: Stage? = null, val cover: String = "", val rating: Double = 0.0, val scale: Int = 5,
    val traits: List<Trait> = emptyList(), val tags: List<String> = emptyList(), val year: Int = 0, val added: String = "", val done: String = "", val used: String = "", val progress: Double = 0.0, val words: String = "")
/** What the vault says of a kind: its shelves, and the names its notes use for the properties written here. */
data class Sort(val name: String, val title: String, val shelves: List<String>, val shelf: String, val rating: String, val skip: Set<String>)
data class Shelves(val things: List<Held>, val libraries: List<String>, val sorts: Map<String, Sort>)
/** Why something may be liked next, in words; empty when it only waits. */
data class Next(val thing: Held, val why: String, val score: Double)
/** What may be meant by what was typed. */
data class Match(val label: String, val kind: String, val ids: JSONObject)
/** What a note says of its thing beyond the list: what it is about, what the person wrote, its other properties, its pages elsewhere. */
data class About(val about: String, val review: String, val facts: List<Pair<String, String>>, val links: List<Pair<String, String>>)

private val IN = mapOf("movie" to "Films & Series", "show" to "Films & Series", "series" to "Films & Series", "anime" to "Films & Series", "album" to "Music", "artist" to "Music", "song" to "Music", "manga" to "Comics",
    "book" to "Books", "science_book" to "Books", "audiobook" to "Books", "video" to "Videos", "article" to "Web pages", "webpage" to "Web pages", "clip" to "Web pages", "paper" to "References")
private val COVERS = listOf("cover", "poster", "image", "thumbnail", "artwork")
private val FACETS = listOf("genres", "topics", "tags")
private val TRAITS = listOf("director" to "maker", "author" to "maker", "authors" to "maker", "artists" to "maker", "cast" to "cast", "genres" to "genre")
private val PLACES = mapOf<String, Pair<String, (String, String) -> String>>(
    "imdb" to ("IMDb" to { v, _ -> "https://www.imdb.com/title/$v/" }), "letterboxd" to ("Letterboxd" to { v, _ -> "https://letterboxd.com/film/$v/" }), "tmdb" to ("TMDB" to { v, t -> "https://www.themoviedb.org/${if (t == "show") "tv" else "movie"}/$v" }),
    "doi" to ("DOI" to { v, _ -> "https://doi.org/$v" }), "arxiv" to ("arXiv" to { v, _ -> "https://arxiv.org/abs/$v" }), "youtube" to ("YouTube" to { v, _ -> "https://www.youtube.com/watch?v=$v" }),
    "musicbrainz" to ("MusicBrainz" to { v, t -> "https://musicbrainz.org/${if (t == "artist") "artist" else "release-group"}/$v" }), "discogs" to ("Discogs" to { v, t -> "https://www.discogs.com/${if (t == "artist") "artist" else "master"}/$v" }),
    "anilist" to ("AniList" to { v, t -> "https://anilist.co/${if (t == "anime") "anime" else "manga"}/$v" }), "openlibrary" to ("Open Library" to { v, _ -> "https://openlibrary.org/works/$v" }))

private fun JSONObject.str(k: String) = if (isNull(k)) "" else optString(k)
private fun JSONArray?.all() = if (this == null) emptyList() else (0 until length()).mapNotNull { optJSONObject(it) }
private fun JSONArray?.words() = if (this == null) emptyList() else (0 until length()).map { optString(it) }
private fun linkWords(s: String) = s.trim().removePrefix("[[").removeSuffix("]]").substringAfterLast('|')
/** `to-watch` as it is read. */
fun human(s: String) = linkWords(s).replace(Regex("[-_]+"), " ").trim().replaceFirstChar { it.uppercase() }

/** Where a shelf stands between "on the list" and "had it", by its name in the kind. */
fun stageOf(shelf: String): Stage? = when (shelf.lowercase()) {
    "to-watch", "to-read", "to-listen", "to-play", "to-see", "watchlist", "wishlist" -> Stage.WAITING
    "watching", "reading", "listening", "playing" -> Stage.BEGUN
    "watched", "read", "listened", "played", "to-write" -> Stage.DONE
    else -> null
}
/** What a written rating is out of: people rate out of 5, 10, 20 or 100, and the number says which. */
fun scaleOf(n: Double) = listOf(5, 10, 20, 100).firstOrNull { n <= it } ?: 100

class Library(private val wire: Wire) {
    private fun ask(method: String, params: JSONObject = JSONObject(), secs: Int = 120) =
        JSONObject(wire.send("POST", "/api/plugins/@catalog/helper", JSONObject().put("method", method).put("params", params).put("timeout_secs", secs).toString()).ifBlank { "{}" })
    private fun write(path: String, key: String, text: String) { wire.send("PUT", "/api/property", JSONObject().put("path", path).put("key", key).put("text", text).toString()) }

    private fun said(c: JSONObject?): String = when (c?.optString("t")) {
        "text", "date" -> c.str("value").ifEmpty { c.str("text") }
        "num" -> c.optDouble("value").let { if (it.isNaN()) "" else if (it % 1.0 == 0.0) it.toLong().toString() else it.toString() }
        "bool" -> if (c.optBoolean("value")) "yes" else ""
        "link" -> c.str("text")
        "list" -> c.optJSONArray("items").all().map(::said).filter { it.isNotEmpty() }.joinToString(", ")
        else -> ""
    }
    private fun names(c: JSONObject?) = (if (c?.optString("t") == "list") c.optJSONArray("items").all() else listOfNotNull(c)).map { linkWords(said(it)).removePrefix("#").trim() }.filter { it.isNotEmpty() && it != "null" }

    fun all(): Shelves {
        class Kind(o: JSONObject) {
            val lib = o.optJSONObject("library") ?: JSONObject(); val name = o.str("name"); val type = o.str("type").ifEmpty { name }.lowercase()
            private val renamed = o.optJSONObject("rename") ?: JSONObject()
            fun own(p: String) = renamed.str(p).ifEmpty { p }
            val title = lib.str("title").ifEmpty { o.str("label").ifEmpty { human(name) } }
            val library = lib.str("in").ifEmpty { IN[name] ?: title }
            val shelf = lib.str("group").let { if (it.isEmpty()) "" else own(it) }
            val keys = lib.optJSONArray("key").words().map(::own)
            val covers = (listOf(lib.str("cover")).filter { it.isNotEmpty() }.map(::own) + COVERS).distinct()
            val shown = o.optJSONArray("properties").words().map(::own)
            val sort = Sort(name, title, lib.optJSONArray("shelves").words(), shelf, own("rating"), (keys + covers + listOf("title", shelf, own("rating"), own("watched"))).toSet())
        }
        val kinds = ask("kinds").optJSONArray("kinds").all().mapNotNull { it.optJSONObject("kind") }.map(::Kind)
        val props = (listOf("file.name", "file.ctime", "type", "title", "year", "last_read", "progress") + kinds.flatMap { k -> k.keys + k.covers + listOf(k.shelf, k.sort.rating, k.own("watched"), k.own("year")) + (FACETS + TRAITS.map { it.first }).map(k::own) + k.shown }).filter { it.isNotEmpty() }.distinct()
        val src = "filters:\n  and:\n    - file.hasProperty(\"type\")\nviews:\n  - type: table\n    name: all\n    order:\n" + props.joinToString("") { "      - ${JSONObject.quote(it)}\n" }
        val view = JSONObject(wire.send("POST", "/api/base/query", JSONObject().put("src", src).toString())).optJSONArray("views").all().firstOrNull() ?: JSONObject()
        val at = view.optJSONArray("columns").all().mapIndexed { i, c -> c.str("key").ifEmpty { c.str("id") } to i }.toMap()
        val of = kinds.associateBy { it.type }
        val things = view.optJSONArray("rows").all().mapNotNull { r ->
            val cells = r.optJSONArray("cells") ?: return@mapNotNull null
            fun cell(p: String) = at[p]?.let { cells.optJSONObject(it) }
            val k = of[linkWords(said(cell("type"))).lowercase()] ?: return@mapNotNull null
            val path = r.str("path"); val shelf = linkWords(said(cell(k.shelf)))
            val given = said(cell(k.sort.rating)).toDoubleOrNull() ?: 0.0; val scale = if (given > 0) scaleOf(given) else 5
            val title = said(cell("title")).ifEmpty { shownName(path) }; val tags = FACETS.flatMap { names(cell(k.own(it))) }.distinct()
            Held(path, title, k.keys.map { said(cell(it)) }.filter { it.isNotEmpty() }.joinToString(" · "), k.library, k.name, shelf, stageOf(shelf),
                k.covers.firstNotNullOfOrNull { p -> cell(p)?.let { c -> c.str("path").ifEmpty { names(c).firstOrNull() } }?.takeIf { it.isNotEmpty() } }.orEmpty(), given / scale * 5, scale,
                TRAITS.flatMap { (p, how) -> names(cell(k.own(p))).map { Trait(how, it) } }, tags, said(cell(k.own("year"))).toIntOrNull() ?: 0, said(cell("file.ctime")), said(cell(k.own("watched"))), said(cell("last_read")),
                part(said(cell("progress"))), (listOf(path, title) + k.shown.map { said(cell(it)) } + tags).joinToString(" "))
        }
        // the libraries the vault makes of a folder or a table, beside the catalog's
        val own = runCatching { JSONArray(String(wire.get("/api/libraries"))).all() }.getOrElse { if (it is NotKept) throw it; emptyList() }.filter { !it.optBoolean("hidden") && (it.str("folder") + it.str("base")).isNotEmpty() }
        val files = own.flatMap { l -> runCatching { JSONObject(String(wire.get("/api/library?id=${q(l.str("id"))}"))).optJSONArray("items").all() }.getOrElse { if (it is NotKept) throw it; emptyList() }.map { i ->
            Held(i.str("path"), i.str("title"), i.str("sub"), l.str("title"), cover = i.str("cover"), progress = i.optDouble("progress", 0.0).takeIf { !it.isNaN() } ?: 0.0, used = i.str("last_read"), added = i.str("modified"), words = "${i.str("path")} ${i.str("title")} ${i.str("sub")}")
        } }
        val all = (things + files).distinctBy { it.path }
        return Shelves(all, all.groupingBy { it.library }.eachCount().entries.sortedByDescending { it.value }.map { it.key }, kinds.associate { it.name to it.sort })
    }
    private fun part(s: String) = (if (s.endsWith("%")) s.dropLast(1).trim().toDoubleOrNull()?.div(100) else s.toDoubleOrNull())?.coerceIn(0.0, 1.0) ?: 0.0

    /** Out of 5, written as its note counts; 0 takes it away. */
    fun rate(t: Held, s: Sort, stars: Double) = write(t.path, s.rating, if (stars <= 0) "" else (stars / 5 * t.scale).let { if (it % 1.0 == 0.0) it.toLong().toString() else it.toString() })
    fun shelve(t: Held, s: Sort, shelf: String) = write(t.path, s.shelf, if (shelf.isEmpty()) "" else "[[$shelf]]")
    /** Its details asked again of the services it is in; what the person wrote stays. */
    fun refresh(t: Held) { ask("refresh", JSONObject().put("path", t.path)) }

    /** What `text` may name: more than one when it had to be searched for. */
    fun matches(text: String): List<Match> {
        val r = ask("preview", JSONObject().put("text", text)).let { it.optJSONObject("result") ?: it }
        val first = r.optJSONObject("candidate") ?: return emptyList()
        return (listOf(first) + if (r.optBoolean("searched")) r.optJSONArray("others").all() else emptyList()).map { c -> Match(c.str("label").ifEmpty { human(c.str("kind")) }, c.str("kind"), c.optJSONObject("ids") ?: JSONObject()) }
    }
    /** Its note, new or the one it had. */
    fun add(text: String, pick: Match?): String = ask("add", JSONObject().put("text", text).apply { if (pick != null) put("kind", pick.kind).put("ids", pick.ids) }, 300).optJSONObject("result")?.str("path")?.ifEmpty { null } ?: error("nothing was recognised in it")

    fun about(t: Held, sort: Sort?): About = aboutOf(JSONObject(String(wire.get("/api/file?path=${q(t.path)}"))).getString("text"), sort)
    /** A picture of the vault, small. */
    fun picture(path: String): ByteArray = wire.get("/api/thumb?path=${q(path)}&w=400")
    /** The first picture a note shows, for a thing with no cover of its own. */
    fun shows(path: String): String? = Regex("""!\[\[([^\]|#]+?\.(?:png|jpe?g|gif|webp|avif|bmp))|!\[[^\]]*]\((\S+?\.(?:png|jpe?g|gif|webp|avif|bmp)(?:\?\S*)?)\)""", RegexOption.IGNORE_CASE).find(JSONObject(String(wire.get("/api/file?path=${q(path)}"))).getString("text"))?.let { m -> m.groupValues[1].ifEmpty { m.groupValues[2] } }
}

private val REVIEW = Regex("""^#{1,6}\s*(reviews?|my review|reseña|crítica|opinión|thoughts)\s*$""", setOf(RegexOption.IGNORE_CASE, RegexOption.MULTILINE))
private val HOUSEKEEPING = setOf("type", "kind", "tags", "aliases", "cssclasses", "created", "updated", "modified", "date", "icon", "topics", "source", "sources", "url", "up", "related", "cover-image", "banner", "linkwarden", "jellyfin", "wikidata", "last_read", "progress")

fun aboutOf(text: String, sort: Sort?): About {
    val props = readNote(text).properties
    val type = props.firstOrNull { it.first == "type" }?.second?.firstOrNull().orEmpty().let(::linkWords).lowercase()
    val body = text.replace("\r\n", "\n").replace(Regex("""\A---\n[\s\S]*?\n---\n?"""), "")
    val at = REVIEW.find(body)
    val rest = at?.let { body.substring(it.range.last + 1) }.orEmpty()
    val end = Regex("""^#{1,2}\s""", RegexOption.MULTILINE).find(rest)?.range?.first ?: rest.length
    val links = LinkedHashMap<String, String>()
    for ((k, vs) in props) for (v in vs) {
        if (k in COVERS) continue
        val known = PLACES[k]
        if (v.startsWith("http://") || v.startsWith("https://")) runCatching { URL(v).host.removePrefix("www.") }.getOrNull()?.takeIf { it.isNotEmpty() }?.let { host -> links.putIfAbsent(PLACES.values.firstOrNull { runCatching { URL(it.second("x", "")).host.removePrefix("www.") }.getOrNull() == host }?.first ?: known?.first ?: host, v) }
        else if (known != null && v.isNotBlank()) links.putIfAbsent(known.first, known.second(v.trim(), type))
    }
    val skip = HOUSEKEEPING + PLACES.keys + COVERS + sort?.skip.orEmpty() + "title"
    val facts = props.filter { (k, v) -> k !in skip && !Regex("""(^|_)(url|ids?)$""").containsMatchIn(k) && v.none { it.startsWith("http") || Regex("""[a-z]{0,3}\d{5,}[a-z]?""", RegexOption.IGNORE_CASE).matches(it.trim()) } }
        .map { (k, v) -> human(k) to v.map { plain(it).replace(Regex("""^(\d{4}-\d{2}-\d{2})T\S*$"""), "$1") }.filter { it.isNotBlank() }.joinToString(", ") }.filter { it.second.isNotEmpty() && it.second.length < 400 }
    return About(readable(if (at == null) body else body.substring(0, at.range.first) + rest.substring(end)), readable(rest.substring(0, end)), facts, links.toList().sortedBy { '.' in it.first })
}
private fun readable(s: String) = s.replace(Regex("""```[\s\S]*?```"""), "").replace(Regex("""!\[\[[^\]]*]]|!\[[^\]]*]\([^)]*\)"""), "").split("\n").filterNot { Regex("""^\s*(#|>|\||%%)""").containsMatchIn(it) }.joinToString("\n") { plain(it) }.replace(Regex("\n{3,}"), "\n\n").trim()

private fun bare(title: String) = title.replace(Regex(""" \(\d{4}\)$"""), "")
private fun stars(n: Double) = "★ " + (Math.round(n * 10) / 10.0).let { if (it % 1.0 == 0.0) it.toInt().toString() else it.toString() }

/** Begun and not finished, the last used first. */
fun begun(all: List<Held>, most: Int = 12) = all.filter { it.progress < 1 && (it.used.isNotEmpty() && it.stage != Stage.DONE || it.stage == Stage.BEGUN) }.sortedWith(compareByDescending<Held> { it.used }.thenBy { it.title }).take(most)

/** What waits, the likeliest to be liked first, each with its reason: from the person's own ratings alone, as the desktop's
 *  start page has it (plugins/beta/catalog/ui/src/start.ts). A maker says more than a genre, and one rating says little. */
fun next(all: List<Held>, most: Int = 6): List<Next> {
    val rated = all.filter { it.rating > 0 }; val usual = if (rated.isEmpty()) 0.0 else rated.map { it.rating }.average()
    val by = rated.flatMap { t -> t.traits.distinct().map { (it.how to it.name.lowercase()) to t } }.groupBy({ it.first }, { it.second })
    val weight = mapOf("maker" to 1.0, "cast" to 0.5, "genre" to 0.4)
    return all.filter { it.stage == Stage.WAITING }.map { t ->
        var score = 0.0; val why = mutableListOf<Pair<Double, String>>()
        for (x in t.traits.distinct()) {
            val like = by[x.how to x.name.lowercase()] ?: continue
            val mean = like.map { it.rating }.average(); val w = weight.getValue(x.how); val top = like.maxBy { it.rating }
            score += ((mean * like.size + 2 * usual) / (like.size + 2) - usual) * w
            if (x.how != "genre" && top.rating >= usual) why.add(w to "${if (x.how == "cast") "With" else "By"} ${x.name}: you gave ${bare(top.title)} ${stars(top.rating)}")
            else if (x.how == "genre" && like.size >= 3 && mean >= usual + 0.25) why.add(w to "${x.name}: you give it ${stars(mean)} on average")
        }
        Next(t, why.maxByOrNull { it.first }?.second.orEmpty(), score)
    }.sortedWith(compareByDescending<Next> { it.score + if (it.why.isEmpty()) 0.0 else 0.2 }.thenBy { it.thing.title }).take(most)
}

private fun folded(s: String) = Normalizer.normalize(s.lowercase(), Normalizer.Form.NFD).replace(Regex("\\p{M}+"), "")
enum class Order(val says: String) { ADDED("Newest first"), TITLE("By title"), YEAR("By year"), RATING("Best first") }
/** What of a library is shown: every word found, on the shelf, in the order asked. */
fun pick(all: List<Held>, library: String, shelf: String, words: String, order: Order): List<Held> {
    val want = folded(words).split(Regex("\\s+")).filter { it.isNotEmpty() }
    return all.filter { (library.isEmpty() || it.library == library) && (shelf.isEmpty() || it.shelf == shelf) && folded(it.words).let { h -> want.all(h::contains) } }.sortedWith(when (order) {
        Order.ADDED -> compareByDescending<Held> { it.added }; Order.TITLE -> compareBy { 0 }; Order.YEAR -> compareByDescending { it.year }; Order.RATING -> compareByDescending { it.rating }
    }.thenBy { folded(it.title) })
}
