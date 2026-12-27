package org.atlas.phone

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.test.junit4.createComposeRule
import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.assertIsOff
import androidx.compose.ui.test.assertIsOn
import androidx.compose.ui.test.isToggleable
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.onRoot
import androidx.compose.ui.test.longClick
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performTouchInput
import com.github.takahirom.roborazzi.captureRoboImage
import org.junit.Assert.assertEquals
import org.junit.Before
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.RuntimeEnvironment
import org.robolectric.annotation.Config
import org.robolectric.annotation.GraphicsMode
import ru.noties.jlatexmath.JLatexMathAndroid
import java.time.LocalDate

/** Every screen drawn on the build machine, light and dark, as pictures to look at (build/pictures/). */
@RunWith(RobolectricTestRunner::class)
@GraphicsMode(GraphicsMode.Mode.NATIVE)
@Config(sdk = [35], qualifiers = "w400dp-h850dp-xhdpi", application = android.app.Application::class)
class PicturesTest {
    @get:Rule val rule = createComposeRule()
    /** The library's own provider does this on a phone. */
    @Before fun formulas() = JLatexMathAndroid.init(RuntimeEnvironment.getApplication())
    private val day = LocalDate.of(2026, 11, 16)

    private fun picture(name: String, dark: Boolean = false, content: @Composable () -> Unit) {
        rule.setContent { AtlasTheme(dark) { Surface(Modifier.fillMaxSize(), color = MaterialTheme.colorScheme.surface) { Box { content() } } } }
        rule.waitForIdle()
        Thread.sleep(400) // what a screen reads off the main thread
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

    @Composable private fun Today() = TodayScreen(day, Loaded(todayOf(day, java.time.LocalTime.of(9, 0), tasks, events, recent, null)), "Notes", { _, _ -> }, {}, {}, {}, {})
    @Test fun today() = picture("today") { Today() }
    @Test fun `today in the dark`() = picture("today-dark", true) { Today() }

    private val projects = listOf(
        Project("a", "Lattice models", "p/Lattice models.md", "projects/lattice", listOf(Item("Green function", "n/g.md", "2026-11-12", "")), listOf(Item("Sweep over U, 4 sites", "r/1.md", "2026-11-14", "running"), Item("Sweep over U, 2 sites", "r/2.md", "2026-11-10", "done")), listOf(Item("Hubbard 1963", "refs/h.md", "", "")), "2026-11-14"),
        Project("b", "Course notes", null, null, listOf(Item("Lecture 1", "n/1.md", "2026-10-02", "")), emptyList(), emptyList(), "2026-10-02"),
    )
    @Test fun notes() = picture("notes") { NotesScreen(Loaded(projects), Loaded(listOf(Entry("notes", "notes", true), Entry("projects", "projects", true), Entry("FOCUS.md", "FOCUS.md", false))), {}, {}, {}, {}, {}, listOf(PluginPage("email", "Email"), PluginPage("catalog", "Library"), PluginPage("manga", "Manga", "manga:library"))) }
    @Test fun project() = picture("project", true) { ProjectScreen(projects[0], {}, {}, {}) }

    @Test fun search() = picture("search") { SearchScreen("hubbard", {}, Loaded(Hits(listOf("refs/papers/Hubbard 1963.md"), listOf(Hit("notes/Lecture 7.md", 10, "# Lecture 7, the Fermi–Hubbard model"), Hit("notes/Lattice.md", 3, "The Hubbard model keeps one orbital per site.")))), {}) }

    @Test fun calendar() = picture("calendar") { CalendarScreen(day, day, Loaded(days(day, 42, day, events, tasks)), null, {}, { _, _ -> }, {}, {}) }
    @Test fun `calendar in the dark`() = picture("calendar-dark", true) { CalendarScreen(day.plusDays(1), day, Loaded(days(day, 42, day, events, tasks)), "No calendar in this vault: your dated tasks are shown.", {}, { _, _ -> }, {}, {}) }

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
    @Test fun `a note with a second version`() = picture("note-versions") { NoteScreen("notes/Green function.md", Loaded(readNote(note)), emptyList(), NoteActions(), {}, {}, {},
        listOf(Aside("notes/Green function.sync-conflict-20261116-101500-LAPTOP.md", "LAPTOP", java.time.LocalDateTime.of(2026, 11, 16, 10, 15)))) }
    @Test fun `the end of a note`() = picture("note-end") { NoteScreen("notes/Green function.md", Loaded(readNote(note.substringAfter("## To check").trim())), listOf(Mention("notes/Lattice.md", "See [[Green function]]")), NoteActions(), {}, {}, {}) }
    @Test fun `a note opens where a link points`() {
        val long = "# Green function\n\n" + (1..40).joinToString("\n\n") { "Paragraph $it, with some words in it." } + "\n\n## To check\n\nThe tail.\n\n" + (1..30).joinToString("\n\n") { "After $it." }
        picture("note-at-heading") { NoteScreen("notes/Green function.md", Loaded(readNote(long)), emptyList(), NoteActions(), {}, {}, {}, at = Spot.Part("To check")) }
        rule.onNodeWithText("The tail.").assertIsDisplayed()
        rule.onNodeWithText("Paragraph 1, with some words in it.").assertDoesNotExist()
    }
    @Test fun `a search result opens its line`() {
        var went: Pair<String, Int>? = null
        rule.setContent { AtlasTheme { SearchScreen("tail", {}, Loaded(Hits(emptyList(), listOf(Hit("notes/G.md", 12, "The tail.")))), {}) { p, l -> went = p to l } } }
        rule.onNodeWithText("The tail.").performClick()
        assertEquals("notes/G.md" to 12, went)
    }
    @Test fun `an event opened`() {
        val talk = Event("Group meeting", day.atTime(10, 0), day.atTime(11, 30), false, "https://meet.example.org/abc", "Work", "notes/Meeting.md", "What to decide:\n- the next run\n- who writes")
        var went = ""
        rule.setContent { AtlasTheme { Surface(Modifier.fillMaxSize()) { CalendarScreen(day, day, Loaded(days(day, 42, day, listOf(talk) + events.drop(1), tasks)), null, {}, { _, _ -> }, { went = it }, {}) } } }
        rule.onNodeWithText("Group meeting").performClick()
        rule.waitForIdle()
        rule.onRoot().captureRoboImage("build/pictures/event.png")
        rule.onNodeWithText("Open its note").performClick()
        assertEquals("notes/Meeting.md", went)
    }
    @Test fun `a task ticked is shown so at once, and back when refused`() {
        var refuse = {}
        rule.setContent { AtlasTheme { TodayScreen(day, Loaded(todayOf(day, java.time.LocalTime.of(9, 0), tasks.take(1), emptyList(), emptyList(), null)), "Notes", { _, no -> refuse = no }, {}, {}, {}, {}) } }
        rule.onNode(isToggleable()).assertIsOff().performClick().assertIsOn()
        rule.runOnIdle { refuse() }
        rule.onNode(isToggleable()).assertIsOff()
    }
    private fun shown(path: String, text: String) = @Composable { NoteScreen(path, Loaded(readNote(text)), emptyList(), NoteActions(files = listOf("log/2026-11-13.md", "log/2026-11-17.md", "refs/doe2020/doe2020.pdf")), {}, {}, {}) }
    @Test fun `a day`() = picture("day", content = shown("log/2026-11-16.md", "```view\ntype: daily.header\n```\n\n## Journal\nA quiet day.\n\n## Log\n- Read a paper\n\n```view\ntype: activity\n```\n"))
    @Test fun `a paper`() = picture("paper", content = shown("refs/doe2020/doe2020.md", "---\nauthors:\n  - Doe, Jane\n  - Roe, Richard\nyear: 2020\npublicationTitle: Journal of Examples\n---\n# An example of a paper\n\n```view\ntype: library.paper\n```\n\n## What it says\nThat examples help.\n"))
    @Test fun `a topic with its table`() = picture("base") {
        val rows = List(12) { BaseRow("n/$it.md", "Note number $it", "2026-11-${10 + it} · Physics · $it", if (it < 3) "subtopic" else "lecture") }
        NoteScreen("notes/Physics.md", Loaded(readNote("# Physics\n\nWhat this topic holds.\n\n![[topic.base]]\n\n## After it\nMore words.")), emptyList(),
            NoteActions(base = { listOf(BaseView("By kind", rows, 12), BaseView("Recent", rows, 12)) }), {}, {}, {})
    }
    @Test fun `a film`() = picture("film", true, shown("films/Example.md", "---\ntype: movie\nyear: 2020\ndirector:\n  - '[[Jane Doe]]'\ngenres:\n  - '[[Drama]]'\nduration: 1h 42m\nstatus: '[[watched]]'\nrating: 8\nposter: https://films.example.org/p.jpg\n---\n\n```view\ntype: catalog.item\n```\n\nTwo people talk about examples.\n"))
    @Test fun vault() = picture("vault") { VaultsScreen(listOf("Notes" to "/storage/emulated/0/Notes"), emptyList(), "/storage/emulated/0/Notes", true, {}, {}, {}, {},
        Sync("notes.example.org answers · Atlas syncs every file · in step 4 min ago", false, true, false, "/storage/emulated/0/Notes"), {}, {}) }
    @Test fun player() = picture("player") { PlayerBar(Playing("An example of a long title that has to be cut somewhere", "Chapter two", true, 0.4f, "books", ""), {}, {}, {}) }
    @Test fun sketch() = picture("sketch") { org.atlas.capture.Sketch({}, {}) {} }
    @Test fun `drawing on a screenshot`() {
        val f = java.io.File.createTempFile("shot", ".png")
        val shot = android.graphics.Bitmap.createBitmap(540, 1200, android.graphics.Bitmap.Config.ARGB_8888).apply { eraseColor(android.graphics.Color.rgb(200, 220, 240)) }
        f.outputStream().use { shot.compress(android.graphics.Bitmap.CompressFormat.PNG, 100, it) }
        picture("sketch-screenshot") { org.atlas.capture.Sketch({}, {}, f) {} }
        f.delete()
    }
    @Test fun `a file's menu`() {
        val asked = mutableListOf<String>()
        val does = FileActions({ p, _ -> asked += "rename $p" }, { asked += "link $it" }, { asked += "folder $it" }, { p, _ -> asked += "trash $p" })
        picture("folder") { androidx.compose.runtime.CompositionLocalProvider(LocalFiles provides does) { FolderScreen("notes/trips", Loaded(listOf(Entry("2026", "notes/trips/2026", true), Entry("Lisbon.md", "notes/trips/Lisbon.md", false))), {}, {}, {}, {}) } }
        rule.onNodeWithText("Lisbon").performTouchInput { longClick() }
        rule.onNodeWithText("Show its folder").assertIsDisplayed()
        rule.onNodeWithText("Rename").performClick()
        assertEquals(listOf("rename notes/trips/Lisbon.md"), asked)
        rule.onNodeWithText("2026").performTouchInput { longClick() }
        rule.onNodeWithText("Copy a link to it").assertDoesNotExist() // a folder has none
        rule.onNodeWithText("Move to the trash").performClick()
        assertEquals("trash notes/trips/2026", asked.last())
    }
    @Test fun `capture's other ways`() = picture("capture-ways") { VaultsScreen(listOf("Notes" to "/storage/emulated/0/Notes"), emptyList(), "/storage/emulated/0/Notes", true, {}, {}, {}, {}, capture = CaptureSetup(true, true, {}, {}, CaptureMore(false, true, 2, {}, {}, {}, {})), details = {}) }
    @Test fun `signed out of the server`() {
        var asked = 0
        picture("signed-out") { androidx.compose.runtime.CompositionLocalProvider(LocalSignIn provides { asked++ }) { FolderScreen("notes", Loaded(listOf(Entry("Lisbon.md", "notes/Lisbon.md", false)), "the server asks you to sign in again", true), {}, {}, {}, {}) } }
        rule.onNodeWithText("Sign in").performClick()
        assertEquals(1, asked)
        rule.onNodeWithText("Lisbon").assertIsDisplayed() // what was read before stays
    }
    private fun login() = Login(io.github.alneb.authelia.Authelia("https://auth.example.org", "https://notes.example.org/"), kotlinx.coroutines.MainScope(), null) {}
    @Test fun `the login in front of a server`() = picture("signin") { SignInScreen(login().apply { user = "alice"; password = "secret"; wrong = "Wrong name or password." }, "notes.example.org", {}, {}) }
    @Test fun `the login's second step`() = picture("signin-second", true) { SignInScreen(login().apply { ways = io.github.alneb.authelia.Ways(true, true, false, true) }, "notes.example.org", {}, {}) }
    @Test fun reminders() = picture("reminders") { VaultsScreen(listOf("Notes" to "/storage/emulated/0/Notes"), emptyList(), "/storage/emulated/0/Notes", true, {}, {}, {}, {}, reminders = ReminderSetup(true, false, {}, {})) }
    @Test fun vaults() = picture("vaults") { VaultsScreen(emptyList(), listOf("Notes" to "/storage/emulated/0/Notes"), null, true, {}, {}, {}, null) }

    @Test fun `a formula is drawn, and one it cannot read is left as text`() {
        assert((Formula.draw("\\frac{a}{b}", 40f, 0) ?: throw AssertionError("not drawn", Formula.why)).height > 40)
        assertEquals(null, Formula.draw("\\nosuchthing{", 40f, 0))
        // as notes write them: names and numbers of equations, bare lines, the desktop's commands
        for (t in listOf("""E = mc^2 \label{eq-energy}""", """a &= b \\ &= c""", """\begin{align*} a &= b \\ c &= d \tag{3} \end{align*}""", """\begin{equation} x \end{equation}""",
            """\bra{\psi}\hat{c}^\dagger\ket{\psi} \in \R""", """\operatorname*{argmin}_x \lvert x \rvert \le \dfrac12 \space\text{Hz}""", """\bm{k} + \cancel{q}"""))
            if (Formula.draw(t, 40f, 0) == null) throw AssertionError(t, Formula.why)
        assertEquals("\\begin{aligned}a &= b\\end{aligned}", Formula.spelled("a &= b"))
    }

    @Test fun `a fault is said and can be tried again`() {
        var tried = 0
        rule.setContent { AtlasTheme { FolderScreen("notes", Loaded(null, "the server did not answer"), {}, {}, {}, { tried++ }) } }
        rule.onNodeWithText("the server did not answer").assertExists()
        rule.onNodeWithText("Try again").performClick()
        assertEquals(1, tried)
    }
}
