package org.atlas.phone

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.test.junit4.createComposeRule
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.onRoot
import androidx.compose.ui.test.performClick
import com.github.takahirom.roborazzi.captureRoboImage
import org.junit.Assert.assertEquals
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config
import org.robolectric.annotation.GraphicsMode
import java.time.LocalDate

/** Every screen drawn on the build machine, light and dark, as pictures to look at (build/pictures/). */
@RunWith(RobolectricTestRunner::class)
@GraphicsMode(GraphicsMode.Mode.NATIVE)
@Config(sdk = [35], qualifiers = "w400dp-h850dp-xhdpi", application = android.app.Application::class)
class PicturesTest {
    @get:Rule val rule = createComposeRule()
    private val day = LocalDate.of(2026, 11, 16)

    private fun picture(name: String, dark: Boolean = false, content: @Composable () -> Unit) {
        rule.setContent { AtlasTheme(dark) { Surface(Modifier.fillMaxSize(), color = MaterialTheme.colorScheme.surface) { Box { content() } } } }
        rule.waitForIdle()
        rule.onRoot().captureRoboImage("build/pictures/$name.png")
    }

    private val tasks = listOf(
        Task("Send the report to [[Alice]]", "notes/Work.md", 4, day), Task("Water the plants", "notes/Home.md", 9, day),
        Task("Renew the library card, which ran out some weeks ago and needs a photo", "notes/Home.md", 12, day.minusDays(9)), Task("Answer the reviewers", "notes/Paper.md", 3, day.minusDays(2)),
        Task("Fix the bicycle", "notes/Home.md", 14, day.minusDays(30)), Task("Tax form", "notes/Home.md", 15, day.minusDays(40)), Task("Book the train", "notes/Trip.md", 2, day.plusDays(3)),
    )
    private val events = listOf(
        Event("Group meeting", day.atTime(10, 0), day.atTime(11, 30), false, "Room 2", "Work", ""),
        Event("Dinner with Bob", day.atTime(20, 0), day.atTime(22, 0), false, "", "Home", ""), Event("Conference", day.plusDays(2).atStartOfDay(), day.plusDays(4).atStartOfDay(), true, "Lisbon", "Work", ""),
    )
    private val recent = listOf("notes/Green function.md", "notes/log/2026-11-16.md", "notes/Trip to Lisbon.md")

    @Composable private fun Today() = TodayScreen(day, Loaded(todayOf(day, java.time.LocalTime.of(9, 0), tasks, events, recent, null)), "Notes", {}, {}, {}, {}, {})
    @Test fun today() = picture("today") { Today() }
    @Test fun `today in the dark`() = picture("today-dark", true) { Today() }

    private val projects = listOf(
        Project("a", "Lattice models", "p/Lattice models.md", "projects/lattice", listOf(Item("Green function", "n/g.md", "2026-11-12", "")), listOf(Item("Sweep over U, 4 sites", "r/1.md", "2026-11-14", "running"), Item("Sweep over U, 2 sites", "r/2.md", "2026-11-10", "done")), listOf(Item("Hubbard 1963", "refs/h.md", "", "")), "2026-11-14"),
        Project("b", "Course notes", null, null, listOf(Item("Lecture 1", "n/1.md", "2026-10-02", "")), emptyList(), emptyList(), "2026-10-02"),
    )
    @Test fun notes() = picture("notes") { NotesScreen(Loaded(projects), Loaded(listOf(Entry("notes", "notes", true), Entry("projects", "projects", true), Entry("FOCUS.md", "FOCUS.md", false))), {}, {}, {}, {}, {}) }
    @Test fun project() = picture("project", true) { ProjectScreen(projects[0], {}, {}, {}) }

    @Test fun search() = picture("search") { SearchScreen("hubbard", {}, Loaded(Hits(listOf("refs/papers/Hubbard 1963.md"), listOf(Hit("notes/Lecture 7.md", 10, "# Lecture 7, the Fermi–Hubbard model"), Hit("notes/Lattice.md", 3, "The Hubbard model keeps one orbital per site.")))), {}) }

    @Test fun calendar() = picture("calendar") { CalendarScreen(day, day, Loaded(days(day, 42, day, events, tasks)), null, {}, {}, {}, {}) }
    @Test fun `calendar in the dark`() = picture("calendar-dark", true) { CalendarScreen(day.plusDays(1), day, Loaded(days(day, 42, day, events, tasks)), "No calendar in this vault: your dated tasks are shown.", {}, {}, {}, {}) }

    private val note = """
        ---
        type: Concept
        topics:
          - '[[Quantum Field Theory]]'
        tags: [many-body, green-functions]
        ---
        # Green function

        The function ${'$'}G(\mathbf{k}, i\omega_n)${'$'} follows from [[Dyson equation|Dyson's equation]], and is **exact** when ${'$'}\Sigma${'$'} is. See `solve.py`.

        $$
        G(\mathbf{k}, i\omega_n) = \frac{1}{i\omega_n + \mu - \epsilon_{\mathbf{k}} - \Sigma(\mathbf{k}, i\omega_n)}
        $$

        ## To check
        - [ ] The sign of ${'$'}\mu${'$'}
        - [x] The high-frequency tail
        - A plain point
          - and one inside it
        1. First
        2. Second

        > [!warning] Careful
        > The tail needs ==many frequencies==.

        | Quantity | Value |
        |---|---|
        | ${'$'}U/t${'$'} | 8 |
        | ${'$'}\beta t${'$'} | 50 |

        ```python
        for n in range(4):
            print(n)
        ```

        ```tasks
        not done
        ```
    """.trimIndent()
    @Test fun note() = picture("note") { NoteScreen("notes/Green function.md", Loaded(readNote(note)), emptyList(), NoteActions(), {}, {}, {}) }
    @Test fun `note in the dark`() = picture("note-dark", true) { NoteScreen("notes/Green function.md", Loaded(readNote(note)), listOf(Mention("notes/Lattice.md", "See [[Green function]]")), NoteActions(), {}, {}, {}) }
    @Test fun `the end of a note`() = picture("note-end") { NoteScreen("notes/Green function.md", Loaded(readNote(note.substringAfter("## To check").trim())), listOf(Mention("notes/Lattice.md", "See [[Green function]]")), NoteActions(), {}, {}, {}) }
    @Test fun vaults() = picture("vaults") { VaultsScreen(emptyList(), listOf("Notes" to "/storage/emulated/0/Notes"), null, true, {}, {}, {}, null) }

    @Test fun `a formula is drawn, and one it cannot read is left as text`() {
        assert((Formula.draw("\\frac{a}{b}", 40f, 0) ?: error("not drawn")).height > 40)
        assertEquals(null, Formula.draw("\\nosuchthing{", 40f, 0))
    }

    @Test fun `a fault is said and can be tried again`() {
        var tried = 0
        rule.setContent { AtlasTheme { FolderScreen("notes", Loaded(null, "the server did not answer"), {}, {}, {}, { tried++ }) } }
        rule.onNodeWithText("the server did not answer").assertExists()
        rule.onNodeWithText("Try again").performClick()
        assertEquals(1, tried)
    }
}
