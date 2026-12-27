package org.atlas.phone

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Text
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.test.assertIsNotEnabled
import androidx.compose.ui.test.hasSetTextAction
import androidx.compose.ui.test.junit4.createComposeRule
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.onRoot
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performTextInput
import androidx.compose.ui.unit.dp
import com.github.takahirom.roborazzi.captureRoboImage
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config
import org.robolectric.annotation.GraphicsMode
import java.io.File

/** The capture box: what it sends, what it keeps, and its pictures (build/pictures/capture-*.png). */
@RunWith(RobolectricTestRunner::class)
@GraphicsMode(GraphicsMode.Mode.NATIVE)
@Config(sdk = [35], qualifiers = "w400dp-h850dp-xhdpi", application = android.app.Application::class)
class CaptureTest {
    @get:Rule val rule = createComposeRule()

    private class Work : CaptureWork {
        val sent = mutableListOf<Pair<String, String>>()
        var kept: Draft? = null
        var fails: String? = null
        var undone = 0
        override val vaults = listOf("/n" to "Notes", "/w" to "Work")
        override fun vaultFor(app: String?) = "/n"
        override fun remember(app: String?, vault: String) {}
        override fun mayWrite(vault: String) = true
        override fun draft() = kept
        override fun keep(d: Draft?) { kept = d }
        override fun names(vault: String) = Names(listOf("notes/Lattice.md", "notes/Green function.md"), listOf("physics", "home"), listOf("notes/Lattice.md"))
        override fun today(vault: String) = listOf(Logged("09:10", "Meeting moved to Thursday", "log/d.md", 4), Logged("11:48", "Idea: plot the gap for each run", "log/d.md", 5), Logged("13:05", "☐ Buy a new pen refill", "log/d.md", 6))
        override fun send(vault: String, text: String, files: List<File>): Outcome { fails?.let { error(it) }; sent.add(vault to text); return Outcome("log/d.md", 7, "Saved in Notes, today") { undone++ } }
        override fun log(vault: String) = "log/d.md"
    }
    private class Host : CaptureHost {
        var shown = 0; var left = 0; var opened = ""
        override fun show(s: CaptureState) { shown++ }
        override fun leave(s: CaptureState) { left++ }
        override fun openNote(vault: String, path: String, line: Int) { opened = path }
        override fun ask(s: CaptureState, what: Ask) {}
        override fun ear(heard: (String, Boolean) -> Unit, level: (Float) -> Unit, ended: (String?) -> Unit) = object : Ear { override fun listen() { level(0.7f); heard("ask Marta", false); heard("ask Marta about the plot", true) }; override fun stop() {} }
    }
    private val work = Work()
    private val host = Host()
    private val page = thingOf("[Hubbard model](https://en.wikipedia.org/wiki/Hubbard_model)")!!
    private fun state(about: Thing? = page) = CaptureState(work, host, null, CoroutineScope(Dispatchers.Main), true).also { s -> about?.let(s::found) }

    private fun show(s: CaptureState, dark: Boolean = false) {
        rule.setContent { AtlasTheme(dark) { Box(Modifier.fillMaxSize().background(if (dark) Color(0xFF101214) else Color.White)) {
            Column(Modifier.padding(24.dp)) { for (i in 1..14) Text("A line of the page under the box, number $i.", color = if (dark) Color.LightGray else Color.DarkGray) }
            CaptureFrame(s)
            Box(Modifier.align(Alignment.BottomCenter)) { CaptureSaid(s) {} }
        } } }
        settle()
    }
    private fun settle() { rule.waitForIdle(); Thread.sleep(300); rule.waitForIdle() }
    private fun picture(name: String) = rule.onRoot().captureRoboImage("build/pictures/capture-$name.png")
    private fun write(words: String) { rule.onNode(hasSetTextAction()).performTextInput(words); settle() }

    @Test fun `opened over a page`() { show(state()); picture("page") }
    @Test fun `in the dark`() { show(state(), true); picture("dark") }

    @Test fun `a task with its day and its page`() {
        show(state())
        write("call the bank tomorrow")
        rule.onNodeWithText("Make it a task for tomorrow").performClick()
        settle(); picture("task")
        rule.onNodeWithText("Save").performClick()
        settle(); picture("saved")
        assertEquals(listOf("/n" to "[] call the bank @tomorrow [Hubbard model](https://en.wikipedia.org/wiki/Hubbard_model)"), work.sent)
        assertEquals(null, work.kept)
        rule.onNodeWithText("Undo").performClick()
        settle(); assertEquals(1, work.undone)
        rule.onNodeWithText("Taken back").assertExists()
    }
    @Test fun `nothing written keeps the link alone, and nothing at all is not sent`() {
        val s = state(); show(s)
        rule.onNodeWithContentDescription("Leave the link out").performClick()
        settle(); rule.onNodeWithText("Save").assertIsNotEnabled()
        rule.onNodeWithText("Add").performClick()
        settle(); rule.onNodeWithText("Save").performClick()
        settle(); assertEquals("[Hubbard model](https://en.wikipedia.org/wiki/Hubbard_model)", work.sent.single().second)
    }
    @Test fun `a refused capture comes back whole, with why`() {
        work.fails = "the vault does not answer"
        val s = state(); show(s)
        write("an idea")
        rule.onNodeWithText("Save").performClick()
        settle(); picture("refused")
        assertTrue(s.open); assertEquals("an idea", s.text.text); assertEquals("an idea", work.kept?.text); assertEquals(1, host.shown)
        rule.onNodeWithText("Not saved: the vault does not answer").assertExists()
    }
    @Test fun `closed with words, it keeps them and offers to go on`() {
        val s = state(); show(s)
        write("half a thought")
        rule.runOnIdle { s.close() }
        settle(); picture("kept")
        assertEquals(Draft("half a thought", page), work.kept)
        rule.onNodeWithText("Go on").performClick()
        settle(); assertTrue(s.open)
    }
    @Test fun `a kept text stays about its own page`() {
        val s = state(null)
        s.resume(Draft("half a thought", page))
        val other = thingOf("https://example.org/other")!!
        s.found(other)
        assertEquals(page, s.thing)
        s.leaveOut()
        assertEquals(other, s.thing); assertTrue(s.withThing)
        s.leaveOut(); assertFalse(s.withThing)
    }
    @Test fun `the log of today`() { show(state()); rule.onNodeWithText("Diary").performClick(); settle(); picture("today"); rule.onNodeWithText("Meeting moved to Thursday").performClick(); assertEquals("log/d.md", host.opened) }
    @Test fun `a note found`() {
        show(state(null)); rule.onNodeWithText("Find a note").performClick(); settle()
        write("gre"); picture("find")
        rule.onNodeWithText("Green function").performClick()
        assertEquals("notes/Green function.md", host.opened)
    }
    @Test fun `a note linked as it is typed`() {
        val s = state(null); show(s)
        write("see [[gre")
        rule.onNodeWithText("Green function").performClick()
        assertEquals("see [[Green function]] ", s.text.text)
    }
    @Test fun `spoken words can be corrected`() {
        val s = state(null); show(s)
        write("tomorrow")
        rule.onNodeWithContentDescription("Speak").performClick()
        settle(); picture("speech")
        assertEquals("tomorrow ask Marta about the plot", s.text.text)
        write("!"); assertFalse(s.hearing)
    }

    @Test fun `words become what the core reads`() {
        assertEquals("[] call @friday", asTask("call on Friday."))
        assertEquals("[] buy milk", asTask("[] buy milk"))
        assertEquals("todo: buy milk @today", asTask("todo: buy milk today"))
        assertEquals(null, dayIn("see @tomorrow and mondays"))
        assertEquals("https://www.youtube.com/watch?v=abcdefghijk&t=761s", thingOf("https://www.youtube.com/watch?v=abcdefghijk", at = 761)!!.markdown)
        assertEquals("YouTube, at 12:41", thingOf("[A talk](https://youtu.be/abcdefghijk)", at = 761)!!.from)
        assertEquals("[A talk](https://youtu.be/abcdefghijk?t=761s)", thingOf("[A talk](https://youtu.be/abcdefghijk)", at = 761)!!.markdown)
        assertEquals(null, thingOf("look at https://example.org"))
        assertEquals(Naming(4, 9, "gre", true), namingAt("see [[gre", 9))
        assertEquals(Naming(4, 8, "phy", false), namingAt("see #phy", 8))
        assertEquals(null, namingAt("see [[Green]] and", 17))
    }
}
