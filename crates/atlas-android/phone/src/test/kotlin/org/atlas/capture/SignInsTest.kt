package org.atlas.capture

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.RuntimeEnvironment
import org.robolectric.annotation.Config

/** One sign-in for a server, whichever of its vaults it was made for and however its address is written. */
@RunWith(RobolectricTestRunner::class)
@Config(sdk = [34])
class SignInsTest {
    private val app = RuntimeEnvironment.getApplication()
    private val v = Vaults(app)
    private val notes = "https://atlas.example.org/v/notes"
    private val lab = "https://atlas.example.org/v/lab"

    @Test fun `a slash after the address changes nothing`() {
        v.useServer("$notes/", "atl_1")
        v.keepCookies("$notes/", true)
        assertEquals("atl_1", v.token(notes))
        assertTrue(v.cookies(notes))
        assertEquals("atl_1", Server.headerMap(app, notes)["x-atlas-token"])
        v.use(notes)
        assertEquals("not listed twice", 1, v.list().size)
    }

    @Test fun `one kept with a slash by an older version is found`() {
        app.getSharedPreferences("atlas", 0).edit().putString("token:$notes/", "atl_old").commit()
        assertEquals("atl_old", v.token(notes))
    }

    @Test fun `another vault of the server is signed in too, another server is not`() {
        v.useServer(notes, "atl_1")
        assertEquals("atl_1", v.token(lab))
        for (other in listOf("https://atlas.example.com/v/notes", "http://atlas.example.org/v/notes", "https://atlas.example.org.evil.com/v/notes", "https://atlas.example.org/other/v/notes")) assertEquals(other, "", v.token(other))
    }

    @Test fun `signed in again, forgotten and removed go for the whole server`() {
        v.useServer(notes, "atl_1"); v.keepGate(notes, "old=1")
        v.useServer(lab, "atl_2"); v.keepGate(lab, "")
        assertEquals("atl_2", v.token(notes)); assertEquals("", v.gate(notes))
        v.remove(lab)
        assertEquals("atl_2", v.token(notes))
        assertTrue("nothing kept for one taken off", app.getSharedPreferences("atlas", 0).all.keys.none { "/v/lab" in it })
        v.forgetSignIn(notes)
        assertEquals("", v.token(notes)); assertFalse(v.cookies(notes))
    }

    @Test fun `what a server is`() {
        assertEquals("https://a.example.org", Vaults.serverOf("https://A.example.org/v/Notes/"))
        assertEquals("https://a.example.org/Atlas", Vaults.serverOf("https://a.example.org/Atlas/v/x"))
        assertEquals("https://a.example.org", Vaults.serverOf("https://a.example.org/"))
    }
}
