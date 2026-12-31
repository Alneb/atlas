package org.atlas.phone

import android.app.Activity
import android.os.Bundle
import android.webkit.CookieManager
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawingPadding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.Checkbox
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.autofill.ContentType
import androidx.compose.ui.semantics.contentType
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.unit.dp
import androidx.lifecycle.lifecycleScope
import io.github.alneb.authelia.Authelia
import io.github.alneb.authelia.AutheliaTrouble
import io.github.alneb.authelia.Next
import io.github.alneb.authelia.SecurityKeys
import io.github.alneb.authelia.Ways
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.launch
import java.net.URI

/**
 * The login at an Authelia in front of a server or a service, in the app's own form (crates/atlas-android/authelia): name and
 * password, then the security key or a code. SignInWebActivity comes here first; signed in, its page finds the session
 * among the app's cookies and goes straight through. Any other gate, or a wish for the web page, goes on to it at once.
 */
class SignInActivity : ComponentActivity() {
    private var login by mutableStateOf<Login?>(null)

    override fun onCreate(state: Bundle?) {
        super.onCreate(state)
        enableEdgeToEdge()
        val to = intent.getStringExtra("service") ?: intent.getStringExtra("server")?.let { it.trimEnd('/') + "/" }
        if (to == null) return finish()
        setContent { AtlasTheme { Surface(Modifier.fillMaxSize(), color = MaterialTheme.colorScheme.surface) {
            val now = login
            if (now == null) Box(Modifier.fillMaxSize(), Alignment.Center) { CircularProgressIndicator() }
            else SignInScreen(now, URI(to).host.orEmpty(), ::goOn, ::finish)
        } } }
        lifecycleScope.launch {
            val found = try { Authelia.inFrontOf(to, CookieManager.getInstance().getCookie(to)) } catch (_: AutheliaTrouble) { null } catch (_: IllegalArgumentException) { null }
            if (found == null) goOn() else login = Login(found, lifecycleScope, this@SignInActivity) { keep(found, it); goOn() }
        }
    }

    /** The page that was asked for, which passes by itself when the session is there. */
    private fun goOn() {
        startActivity(android.content.Intent().putExtras(intent).setClassName(this, "org.atlas.capture.SignInWebActivity").putExtra("passed", true))
        finish()
    }

    /** The session among the app's cookies, for every address it opens: a page's requests and the plugins' send it from there. */
    private fun keep(at: Authelia, remembered: Boolean) {
        val jar = CookieManager.getInstance()
        val lasts = if (remembered) "; Max-Age=$MONTH" else ""
        for (url in listOf(at.target, at.address)) {
            val domain = domainOf(url) { at.cookie(it) != null }
            val safe = if (url.startsWith("https:")) "; Secure" else ""
            at.cookie(url)?.split("; ")?.forEach { one ->
                // one of the same name for this host alone, from a sign-in in the browser, would go beside it
                if (domain != null) jar.setCookie(url, "${one.substringBefore('=')}=; Path=/; Max-Age=0$safe")
                jar.setCookie(url, "$one; Path=/; HttpOnly$safe$lasts" + domainFor(one, domain))
            }
        }
        jar.flush()
    }

    private companion object { const val MONTH = 31 * 24 * 3600 }
}

/** A cookie called `__Host-…` is for its own host only: browsers refuse one that names a domain. */
internal fun domainFor(cookie: String, domain: String?) = if (domain == null || cookie.startsWith("__Host-")) "" else "; Domain=$domain"

/** The widest domain above `url`'s host that the session `opens`, as Authelia set it; null: that host alone. */
internal fun domainOf(url: String, opens: (String) -> Boolean): String? {
    val at = URI(url)
    val names = at.host.orEmpty().split('.')
    if (names.size < 2 || names.last().all(Char::isDigit)) return null
    return (names.size - 2 downTo 0).map { names.drop(it).joinToString(".") }.firstOrNull { opens("${at.scheme}://$it/") }
}

/** One login, step by step. Of the secrets nothing is written down. */
internal class Login(val authelia: Authelia, private val scope: CoroutineScope, private val activity: Activity?, private val done: (remembered: Boolean) -> Unit) {
    var user by mutableStateOf("")
    var password by mutableStateOf("")
    var code by mutableStateOf("")
    var remember by mutableStateOf(true)
    /** What can be the second proof, once one is asked for. */
    var ways by mutableStateOf<Ways?>(null)
    var busy by mutableStateOf(false)
    /** The key is waited for. */
    var touch by mutableStateOf(false)
    var wrong by mutableStateOf<String?>(null)

    private fun go(refused: String, step: suspend () -> Unit) {
        if (busy) return
        busy = true
        wrong = null
        scope.launch {
            try { step() } catch (e: AutheliaTrouble) { wrong = e.said(authelia.host, refused) } finally { busy = false }
        }
    }

    private suspend fun after(next: Next) {
        if (next == Next.DONE) {
            if (authelia.cookie() == null) wrong = "This login doesn't open that address." else done(remember)
            return
        }
        val can = authelia.ways()
        ways = can
        if (can.key && SecurityKeys.here && (can.prefersKey || !can.code)) byKey()
    }

    private suspend fun byKey() {
        val options = authelia.keyOptions()
        touch = true
        val answer = try { SecurityKeys.ask(activity ?: return, authelia, options) } finally { touch = false }
        if (answer != null) after(authelia.key(answer))
    }

    fun enter() { if (user.isNotBlank() && password.isNotEmpty()) go("Wrong name or password.") { after(authelia.password(user.trim(), password, remember)) } }
    fun key() = go("The key was not accepted.") { byKey() }
    fun sendCode() { if (code.isNotBlank()) go("Wrong code.") { after(authelia.code(code)) } }
    fun sendPassword() { if (password.isNotEmpty()) go("Wrong password.") { after(authelia.secondPassword(password)) } }
}

/** What went wrong, in words; `refused` is what it says to a proof that was turned down. */
internal fun AutheliaTrouble.said(host: String, refused: String): String = when (this) {
    is AutheliaTrouble.Refused -> refused
    is AutheliaTrouble.TooMany -> "Too many tries. Wait ${seconds?.let { "${(it + 59) / 60} min" } ?: "a little"}."
    is AutheliaTrouble.Unreachable -> "$host doesn't answer."
    is AutheliaTrouble.NeedsPage -> "Your password must be changed first, on the web page."
    is AutheliaTrouble.NoKeys -> "No app on this device could ask for your key. Use a code or the web page."
    is AutheliaTrouble.Unexpected -> "Atlas doesn't understand $host. Use the web page."
}

@Composable
internal fun SignInScreen(login: Login, site: String, web: () -> Unit, close: () -> Unit) {
    val ways = login.ways
    Column(Modifier.fillMaxSize().safeDrawingPadding().verticalScroll(rememberScrollState()), horizontalAlignment = Alignment.CenterHorizontally) {
        Column(Modifier.widthIn(max = 440.dp).fillMaxWidth().padding(24.dp), Arrangement.spacedBy(14.dp)) {
            Text(if (ways == null) "Sign in to $site" else "One more step", style = MaterialTheme.typography.titleLarge)
            Text("at ${login.authelia.host}", style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
            if (ways == null) First(login) else Second(login, ways)
            login.wrong?.let { Text(it, color = MaterialTheme.colorScheme.error, style = MaterialTheme.typography.bodyMedium) }
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                TextButton(web, enabled = !login.busy) { Text("Use the web page") }
                TextButton(close) { Text("Cancel") }
            }
        }
    }
}

@Composable
private fun First(login: Login) {
    OutlinedTextField(login.user, { login.user = it }, Modifier.fillMaxWidth().semantics { contentType = ContentType.Username }, label = { Text("User name") }, singleLine = true, enabled = !login.busy,
        keyboardOptions = KeyboardOptions(autoCorrectEnabled = false, keyboardType = KeyboardType.Ascii, imeAction = ImeAction.Next))
    Secret(login, login::enter)
    Row(verticalAlignment = Alignment.CenterVertically) {
        Checkbox(login.remember, { login.remember = it }, enabled = !login.busy)
        Text("Stay signed in")
    }
    Go(if (login.busy) "Signing in…" else "Sign in", !login.busy, login::enter)
}

@Composable
private fun Second(login: Login, ways: Ways) {
    val key = ways.key && SecurityKeys.here
    if (key) Go(if (login.touch) "Waiting for your key…" else "Use your security key", !login.busy, login::key)
    when {
        ways.code -> {
            OutlinedTextField(login.code, { login.code = it }, Modifier.fillMaxWidth().semantics { contentType = ContentType.SmsOtpCode }, label = { Text("One-time code") }, singleLine = true, enabled = !login.busy,
                keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number, imeAction = ImeAction.Go), keyboardActions = KeyboardActions(onGo = { login.sendCode() }))
            Go("Continue", !login.busy && login.code.isNotBlank(), login::sendCode)
        }
        ways.password -> { Secret(login, login::sendPassword); Go("Continue", !login.busy, login::sendPassword) }
        !key -> Text("Your second step only works on the web page.")
    }
}

@Composable
private fun Secret(login: Login, send: () -> Unit) =
    OutlinedTextField(login.password, { login.password = it }, Modifier.fillMaxWidth().semantics { contentType = ContentType.Password }, label = { Text("Password") }, singleLine = true, enabled = !login.busy,
        visualTransformation = remember { PasswordVisualTransformation() },
        keyboardOptions = KeyboardOptions(autoCorrectEnabled = false, keyboardType = KeyboardType.Password, imeAction = ImeAction.Go), keyboardActions = KeyboardActions(onGo = { send() }))

@Composable
private fun Go(says: String, on: Boolean, does: () -> Unit) = Button(does, Modifier.fillMaxWidth().heightIn(min = 48.dp), enabled = on) { Text(says) }
