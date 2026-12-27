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
        assertEquals(Block.Other("tasks"), b[3])
        assertEquals(Block.Table(listOf("a", "b"), listOf(listOf("`x|y`", "\$|q|\$"))), b[4])
    }

    @Test fun `callouts and embeds`() {
        val b = readNote("> [!note] Read this\n> - [ ] inside\n\n![[plot.png|300]]\n![A cat](img/cat.jpg)\n").blocks
        assertEquals(Block.Callout("note", "Read this", listOf(Block.Item(0, null, false, "inside", 2))), b[0])
        assertEquals(Block.Embed("plot.png", "300"), b[1])
        assertEquals(Block.Embed("img/cat.jpg", "A cat"), b[2])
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
}
