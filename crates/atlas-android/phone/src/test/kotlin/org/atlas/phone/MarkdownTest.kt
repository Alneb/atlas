package org.atlas.phone

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class MarkdownTest {
    @Test fun `a task keeps the line of its file, past the properties`() {
        val n = readNote("---\ntype: log\ntags: [a, b]\ntopics:\n  - '[[Field theory]]'\n---\n# Day\n\n- [ ] Call the bank ^x1\n- [x] Done\n  still it\n")
        assertEquals(listOf("type" to listOf("log"), "tags" to listOf("a", "b"), "topics" to listOf("[[Field theory]]")), n.properties)
        assertEquals(Block.Item(0, null, false, "Call the bank", 9), n.blocks[1])
        assertEquals(Block.Item(0, null, true, "Done still it", 10), n.blocks[2])
    }

    @Test fun `formulas, code, tables and what only the editor shows`() {
        val b = readNote("Text\n$$\nE = mc^2\n$$\n```python\nx = 1\n```\n```tasks\nnot done\n```\n| a | b |\n|---|---|\n| `x|y` | \$|q|\$ |\n").blocks
        assertEquals(Block.Formula("E = mc^2"), b[1])
        assertEquals(Block.Code("python", "x = 1"), b[2])
        assertEquals(Block.Other(listOf("tasks")), b[3])
        assertEquals(Block.Table(listOf("a", "b"), listOf(listOf("`x|y`", "\$|q|\$"))), b[4])
    }

    @Test fun `comments are not shown, one left open is`() {
        val b = readNote("<!-- made by Atlas -->\n## Pages\n<!-- two\nlines -->\nText\n<!-- open\nmore\n").blocks
        assertEquals(listOf(Block.Heading(2, "Pages"), Block.Paragraph("Text <!-- open more")), b)
    }

    @Test fun `callouts and embeds`() {
        val b = readNote("> [!note] Read this\n> - [ ] inside\n\n![[plot.png|300]]\n![A cat](img/cat.jpg)\n").blocks
        assertEquals(Block.Callout("note", "Read this", listOf(Block.Item(0, null, false, "inside", 2))), b[0])
        assertEquals(Block.Embed("plot.png", "300"), b[1])
        assertEquals(Block.Embed("img/cat.jpg", "A cat"), b[2])
    }

    @Test fun `a link, a search or a task finds its block`() {
        val n = readNote("---\ntype: log\n---\n# Day\n\nFirst line\nsecond line ^two\n\n## The \$G_0\$ [[Wick|theorem]]\n| a |\n|---|\n| 1 |\n^tab\n\n```python\nx\n```\n> [!note] T\n> - [ ] inside\n")
        assertEquals(listOf(4, 6, 9, 10, 15, 18), n.lines)
        fun at(s: Spot) = n.blockAt(s)
        assertEquals(1, at(Spot.Line(7))); assertEquals(1, at(Spot.Part("^two")))
        assertEquals(3, at(Spot.Part("^tab"))); assertEquals(5, at(Spot.Line(19)))
        assertEquals(0, at(Spot.Part("day"))); assertEquals(2, at(Spot.Part("Day#The G_0 theorem")))
        assertNull(at(Spot.Line(2))); assertNull(at(Spot.Part("Nowhere"))); assertNull(at(Spot.Part("^none")))
        assertEquals(Spot.Part("page=3"), spotOf("a.pdf#page=3")); assertNull(spotOf("a"))
    }

    @Test fun `a line's links, formulas and emphasis`() {
        assertEquals(
            listOf(Span.Text("See "), Span.Link("the theorem", "Wick's theorem", true), Span.Text(" for "), Span.Math("G_0^{-1}"), Span.Text(" and "), Span.Text("all", bold = true), Span.Text(" "), Span.Tag("#qft")),
            spans("See [[Wick's theorem|the theorem]] for \$G_0^{-1}\$ and **all** #qft"),
        )
        assertEquals(listOf(Span.Text("It cost \$5 and \$6, snake_case_name")), spans("It cost \$5 and \$6, snake_case_name"))
    }

    @Test fun `a link finds its file, the shortest path of the name`() {
        val files = listOf("a/b/Note.md", "a/Note.md", "x/plot.png")
        assertEquals("a/Note.md", resolve("Note#Part", files))
        assertEquals("a/b/Note.md", resolve("b/note", files))
        assertEquals("x/plot.png", resolve("plot.png", files))
        assertNull(resolve("Nothing", files))
        assertTrue(shownName("a/Note.md#^x1") == "Note › x1")
    }

    @Test fun `blocks the phone draws itself, and the others in one line`() {
        val b = readNote("```view\ntype: library.paper\n```\n\n```view\ntype: runs.setup\n```\n\n```view\nsort: x\ntype: runs.files\n```\nText").blocks
        assertEquals(listOf(Block.View("library.paper"), Block.Other(listOf("runs.setup", "runs.files")), Block.Paragraph("Text")), b)
        assertEquals(listOf(1, 2), readNote("a\n```tasks\n```\n```view\ntype: x.y\n```\n```view\ntype: x.z\n```\n").lines)
    }

    @Test fun `the logs before and after, across months and years`() {
        val files = listOf("notes/log/2026/12-December/2026-12-31.md", "notes/log/2027/01-January/2027-01-04.md", "notes/log/2026/12-December/2026-12-15.md", "notes/2027-01-01 A clip.md", "notes/log/README.md")
        assertEquals("notes/log/2026/12-December/2026-12-15.md" to "notes/log/2027/01-January/2027-01-04.md", beside("notes/log/2026/12-December/2026-12-31.md", files))
        assertEquals("Thursday 31 December 2026", dayTitle(files[0]))
        assertEquals("README", dayTitle("notes/log/README.md"))
        assertEquals(null to null, beside("notes/log/README.md", files))
    }

    @Test fun `a paper's file, and what a film says of itself`() {
        val files = listOf("refs/k/k.md", "refs/k/a.pdf", "refs/k/k.pdf", "refs/k/more/z.pdf")
        assertEquals("refs/k/k.pdf", paperFile("refs/k/k.md", listOf("files" to listOf("k.pdf")), files))
        assertEquals("refs/k/a.pdf", paperFile("refs/k/k.md", emptyList(), files))
        assertEquals(listOf("By" to "[[Jane Doe]]", "Year" to "2020", "Status" to "[[watched]]"), facts(listOf("status" to listOf("[[watched]]"), "year" to listOf("2020"), "director" to listOf("[[Jane Doe]]"))))
    }

    @Test fun `a task's fields are said in words, apart from its own`() {
        assertEquals("Pay the rent" to "Due 25 Nov · Done 28 Nov", taskParts("Pay the rent 📅 2026-11-25 ✅ 2026-11-28"))
        assertEquals("Water #home" to "Every 2 weeks · Important", taskParts("Water 🔁 every 2 weeks 🔺 #home ➕ 2026-11-01"))
        assertEquals("Plain" to "", taskParts("Plain"))
    }
}
