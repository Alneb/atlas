package org.atlas.phone

import android.annotation.SuppressLint
import android.content.Context
import android.content.Intent
import android.content.MutableContextWrapper
import android.net.Uri
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.view.ViewGroup
import android.webkit.JavascriptInterface
import android.webkit.RenderProcessGoneDetail
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.safeDrawing
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.viewinterop.AndroidView
import org.atlas.capture.Door
import org.json.JSONArray
import org.json.JSONObject
import java.io.ByteArrayInputStream

/** Writing: the one page of the vault this app still shows, the desktop's editor. It is loaded once and kept, so the
 *  second note opens at once and leaving never cuts a save short. */
class EditorActivity : ComponentActivity() {
    companion object { const val VAULT = "vault"; const val PATH = "path"; const val COMMAND = "command"; const val PLUGIN = "plugin" }

    override fun onCreate(state: Bundle?) {
        super.onCreate(state)
        enableEdgeToEdge()
        val vault = intent.getStringExtra(VAULT) ?: return finish()
        val page = Page.of(this, vault)
        page.wrapper.baseContext = this
        val path = intent.getStringExtra(PATH)
        if (state == null) {
            if (path != null) page.run("atlasShell.open(${JSONObject.quote(path)})")
            intent.getStringExtra(PLUGIN)?.let { page.run("atlasShell.plugin(${JSONObject.quote(it)})") }
            intent.getStringExtra(COMMAND)?.let { page.run("atlasShell.command(${JSONObject.quote(it)})") }
        }
        // Back: what is open over the text first (a menu, a dialog), then out, the text given up so that it saves
        val leave = { page.web.evaluateJavascript("(window.atlasShell && atlasShell.dismiss && atlasShell.dismiss()) || (document.activeElement && document.activeElement.blur(), false)") { if (it != "true") finish() } }
        setContent { AtlasTheme { Surface(Modifier.fillMaxSize(), color = MaterialTheme.colorScheme.surface) {
            BackHandler { leave() }
            Column(Modifier.windowInsetsPadding(WindowInsets.safeDrawing)) {
                Bar(page.title.ifEmpty { path?.let(::shownName) ?: if (intent.hasExtra(PLUGIN)) "" else "New note" }, { leave() }) { TextButton({ leave() }) { Text("Done") } }
                HorizontalDivider(color = MaterialTheme.colorScheme.outlineVariant)
                Box(Modifier.weight(1f)) {
                    AndroidView({ page.web.also { (it.parent as? ViewGroup)?.removeView(it) } }, Modifier.fillMaxSize())
                    if (page.state.isNotEmpty()) Surface(Modifier.fillMaxSize(), color = MaterialTheme.colorScheme.surface) { Quiet(page.state) }
                }
            }
        } } }
    }

    override fun onDestroy() {
        Page.now?.let { if (it.wrapper.baseContext === this) { (it.web.parent as? ViewGroup)?.removeView(it.web); it.wrapper.baseContext = applicationContext } }
        super.onDestroy()
    }

    /** The kept page of one vault. */
    class Page private constructor(app: Context, private val vault: String) {
        companion object {
            var now: Page? = null
            fun of(c: Context, vault: String): Page {
                now?.takeIf { it.vault == vault && !it.dead }?.let { return it }
                now?.web?.destroy()
                return Page(c.applicationContext, vault).also { now = it }
            }
        }

        private val ui = Handler(Looper.getMainLooper())
        private val door = Door(app)
        private val waiting = mutableListOf<String>()
        private var ready = false
        var dead = false
        val wrapper = MutableContextWrapper(app)
        val web = WebView(wrapper)
        /** What is said over the page until it can be used ("" once it can). */
        var state by mutableStateOf("Opening the editor…")
        var title by mutableStateOf("")

        init { load() }

        /** Runs `js` once the page has its interface. */
        fun run(js: String) { if (ready) web.evaluateJavascript(js, null) else waiting.add(js) }

        @SuppressLint("SetJavaScriptEnabled", "JavascriptInterface")
        private fun load() {
            web.settings.apply { javaScriptEnabled = true; domStorageEnabled = true; allowFileAccess = false; textZoom = 100 }
            web.addJavascriptInterface(Bridge(), "AtlasNative")
            web.webViewClient = object : WebViewClient() {
                override fun onRenderProcessGone(v: WebView, d: RenderProcessGoneDetail): Boolean { dead = true; state = "The editor stopped. Go back and open the note again."; return true }
                override fun shouldInterceptRequest(v: WebView, r: WebResourceRequest): WebResourceResponse? = if (door.onServer(vault) && r.method == "GET") own(r.url) else null
                override fun shouldOverrideUrlLoading(v: WebView, r: WebResourceRequest): Boolean {
                    if (r.url.authority == Uri.parse(v.url ?: "").authority || door.onServer(vault) && !ready) return false // its own pages, a server's sign-in
                    runCatching { wrapper.startActivity(Intent(Intent.ACTION_VIEW, r.url).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) }
                    return true
                }
            }
            Thread {
                val at = runCatching { door.start(vault); door.page(vault) }
                ui.post { at.fold(web::loadUrl) { dead = true; state = "The editor could not open: ${it.message}" } }
            }.start()
            ui.postDelayed({ if (!ready && !dead) state = "The editor is taking long. Your notes can still be read: go back." }, 20_000)
        }

        /** A server's vault: the page's own files from the app, its data from the server. */
        private fun own(u: Uri): WebResourceResponse? {
            val base = Uri.parse(vault)
            if (u.authority != base.authority) return null
            val path = u.path ?: "/"
            val m = Regex("^(/v/[^/]+)(/.*)?$").find(path)
            val prefix = m?.groupValues?.get(1) ?: base.path.orEmpty().trimEnd('/')
            val rel = m?.groupValues?.get(2)?.ifEmpty { "/" } ?: path
            if (listOf("/api", "/auth/", "/login", "/plugin-files/").any(rel::startsWith)) return null
            val (type, bytes) = door.pageFile(vault, rel.drop(1), prefix) ?: return null
            return WebResourceResponse(type, "UTF-8", ByteArrayInputStream(bytes))
        }

        /** What the page may ask of the app (ui/src/lib/native-bridge.ts). */
        @Suppress("unused")
        inner class Bridge {
            @JavascriptInterface fun ready() { ui.post { ready = true; state = ""; waiting.forEach { web.evaluateJavascript(it, null) }; waiting.clear() } }
            @JavascriptInterface fun tabs(json: String) {
                val a = JSONArray(json)
                val shown = (0 until a.length()).map(a::getJSONObject).firstOrNull { it.optBoolean("active") }?.optString("title").orEmpty()
                ui.post { title = shown.removeSuffix(".md") }
            }
            @JavascriptInterface fun fontScale(): String = wrapper.resources.configuration.fontScale.toString()
            @JavascriptInterface fun nativeOpens(path: String): String = (wrapper.baseContext is EditorActivity && door.reads(path)).toString()
            @JavascriptInterface fun openNative(path: String) { ui.post { (wrapper.baseContext as? EditorActivity)?.let { door.read(it, path) } } }
        }
    }
}
