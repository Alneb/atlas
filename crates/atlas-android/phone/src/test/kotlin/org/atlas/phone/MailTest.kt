package org.atlas.phone

import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config
import java.time.LocalDateTime
import java.time.ZoneId

@RunWith(RobolectricTestRunner::class)
@Config(sdk = [35], application = android.app.Application::class)
class MailTest {
    /** The engine, answering by method. */
    private class Engine(val answers: Map<String, String>) : Wire {
        val asked = mutableListOf<Pair<String, JSONObject>>()
        override fun get(path: String) = path.toByteArray()
        override fun send(method: String, path: String, json: String): String { val o = JSONObject(json); asked.add(o.getString("method") to o.getJSONObject("params")); return answers[o.getString("method")] ?: error("no answer") }
    }
    private val zone = ZoneId.of("UTC")
    private val who = """{"accounts":[{"name":"Work","identities":["Me <me@example.org>","Alias <alias@example.org>"],"main":true,"status":{"state":"idle"}}],"own":["me@example.org"]}"""

    @Test fun `a list is read as the engine gives it, and a fault of an account is said`() {
        val row = """{"thread":7,"id":70,"account":"Work","folder":"INBOX","subject":"Hello","from":[{"name":"Ana Ruiz","addr":"ana@example.org"},{"name":"","addr":"me@example.org"}],"count":2,"unread":1,"flagged":true,"has_attachments":false,"draft":false,"date":100,"snippet":"Hi","folder_role":"inbox"}"""
        val e = Engine(mapOf("watch" to who, "list" to """{"rows":[$row],"total":9}"""))
        val l = Mail(e, zone).list(MailBox.INBOX, "", 50)
        assertEquals(9, l.total); assertEquals("", l.trouble)
        assertEquals("Ana Ruiz, me", senders(l.rows[0].from, l.own)); assertTrue(l.rows[0].unread && l.rows[0].starred)
        Mail(e, zone).list(MailBox.INBOX, "from:ana", 50)
        assertEquals("" to "from:ana", e.asked.last().second.let { it.getString("view") to it.getString("query") })
        assertEquals("Work: wrong password", Mail(Engine(mapOf("watch" to who.replace(""""state":"idle"""", """"state":"error","error":"wrong password""""), "list" to """{"rows":[],"total":0}""")), zone).list(MailBox.INBOX, "", 50).trouble)
        assertTrue(Mail(Engine(mapOf("watch" to """{"accounts":[]}""", "list" to """{"rows":[],"total":0}""")), zone).list(MailBox.INBOX, "", 50).trouble.startsWith("No mail account"))
    }

    @Test fun `what is moved can be put back where it was`() {
        val e = Engine(mapOf("archive" to """{"moved":[{"id":70,"from":"INBOX","to":"Archive"}]}""", "undo" to "{}"))
        Mail(e).archive(70)()
        assertEquals("undo", e.asked.last().first); assertEquals("INBOX", e.asked.last().second.getJSONArray("moved").getJSONObject(0).getString("from"))
    }

    @Test fun `an answer goes back to the engine as it gave it`() {
        val e = Engine(mapOf("compose_for" to """{"account":"Work","from":"","to":"Ana <ana@example.org>","cc":"","subject":"Re: Hello","reply_to":70,"forward":null,"files":[],"quote":{"from":"Ana","date":1,"text":"Hi"}}""", "send" to """{"message_id":"x","refused":[]}""", "save_draft" to """{"id":81}"""))
        val l = Mail(e).reply(70, "reply")
        assertEquals("Ana\nHi", l.quote)
        assertEquals("", Mail(e).send(l.copy(body = "Yes", files = listOf(MailFile("a.txt", "text/plain", 2, data = "aGk="), MailFile("b.pdf", "", 9, 3, from = 70)))))
        val sent = e.asked.last().second
        assertEquals(70, sent.getLong("reply_to")); assertTrue(sent.isNull("forward")); assertEquals("aGk=", sent.getJSONArray("files").getJSONObject(0).getString("data"))
        assertEquals("[70,3]", sent.getJSONArray("files").getJSONObject(1).getJSONArray("from").toString())
        assertEquals(81L, Mail(e).keep(l))
        assertEquals(l, savedLetter(l.saved()))
    }

    @Test fun `a mail is not sent to nobody or to half an address`() {
        assertEquals("Say who it is for.", Letter(body = "x").wrong())
        assertEquals("One of the addresses is not complete.", Letter(to = "ana@example.org, bo").wrong())
        assertNull(Letter(to = "\"Ruiz, Ana\" <ana@example.org>, bo@example.org, ").wrong())
        assertEquals(Person("Ruiz, Ana", "ana@example.org"), people("\"Ruiz, Ana\" <ana@example.org>").single())
    }

    @Test fun `what a mail quotes is apart`() {
        assertEquals("Yes." to "On Monday Ana wrote:\n> Hi\n> there", quoted("Yes.\n\nOn Monday Ana wrote:\n> Hi\n> there\n"))
        assertEquals("> only this" to "", quoted("> only this"))
        assertEquals("a\n> b\nc" to "", quoted("a\n> b\nc"))
    }

    @Test fun `an invitation's time is told in this zone`() {
        val e = Engine(mapOf("thread" to """{"thread":7,"subject":"S","messages":[{"id":70,"from":[],"to":[],"date":5,"seen":true,"body":{"html":"<p>x</p>","plain":false,"remote":2,"remote_allowed":false,"attachments":[],"invite":{"method":"REQUEST","summary":"Talk","start":"2026-11-16T10:00:00-05:00","end":"2026-11-16T11:00:00-05:00","mine":false}}}]}"""))
        val m = Mail(e, zone).talk(70).messages.single()
        assertEquals("Mon 16 Nov, 15:00 – 16:00", m.invite!!.time); assertTrue(m.invite!!.asks); assertEquals(2, m.remote)
    }

    @Test fun `nothing runs in a mail's page, and pictures from outside load only when asked for`() {
        val p = mailPage("<img src=https://example.org/a.png>", false, false)
        assertTrue("default-src 'none'" in p); assertFalse("https:" in p.substringBefore("</head>")); assertTrue("https:" in mailPage("", true, false).substringBefore("</head>"))
    }

    @Test fun `the times it can come back at are to come`() {
        val now = LocalDateTime.of(2026, 11, 16, 22, 30) // a Monday
        val l = Mail(Engine(emptyMap()), zone).laters(now)
        assertEquals(listOf("Tomorrow, 08:00", "Saturday, 08:00", "Monday, 08:00"), l.map { it.first }); assertTrue(l.all { it.second > now.atZone(zone).toEpochSecond() })
    }
}
