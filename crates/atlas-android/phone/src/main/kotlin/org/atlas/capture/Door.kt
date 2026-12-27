package org.atlas.capture

import android.app.Activity
import android.content.Context
import org.json.JSONArray
import org.json.JSONObject

/** The one way from the new app's screens to what the first app already does without a screen: which vaults this phone
 *  has, the core for a folder or the server for the others, the sign-ins and the readers. In this package because those
 *  classes are private to it. Everything here but the vault list talks to the core: never on the main thread. */
class Door(context: Context) {
    private val app = context.applicationContext
    private val vaults = Vaults(app)

    init { Server.init(app) }

    data class Found(val name: String, val path: String)

    val current: String? get() = vaults.current()
    fun all(): List<Found> = vaults.list().map { Found(vaults.title(it), it) }
    fun use(vault: String) = vaults.use(vault)
    fun name(vault: String): String = vaults.title(vault)
    fun ownName(vault: String): String = Vaults.name(vault)
    fun onServer(vault: String) = Server.`is`(vault)

    fun mayReadFolders() = VaultChoice.canWriteStorage(app)
    fun askForFolders(from: Activity) = VaultChoice.askStorage(from)
    fun askForServer(from: Activity, chosen: (String) -> Unit) = VaultChoice.askServer(from, Look(from), vaults) { chosen(it) }

    /** The ways in to a server's vault again, its session over. */
    fun signInAgain(from: Activity, vault: String, done: () -> Unit) = VaultChoice.signIn(from, Look(from), vaults, vault) { done() }
    fun signedOut(e: Throwable) = e is VaultFiles.SignedOut

    /** The vault folders on this phone. */
    fun find(then: (List<Found>) -> Unit) = VaultChoice.find { json ->
        val a = runCatching { JSONArray(json) }.getOrDefault(JSONArray())
        then((0 until a.length()).map { a.getJSONObject(it) }.map { Found(it.optString("name"), it.optString("path")) })
    }

    /** The core up for `vault`, its carried plugins brought up to date first, as the first app does. */
    fun start(vault: String) {
        if (onServer(vault)) return
        if (!Local.running(vault)) Bundled.sync(app, vault)
        Local.of(app, vault)
        val mirror = vaults.mirror(vault)
        Core.mirror(vault, mirror ?: "", if (mirror == null) "" else Web.cookies(app, mirror))
    }

    /** The address that opens the vault's page in this app's own web view: a folder's is good once (its cookie). */
    fun page(vault: String): String {
        if (onServer(vault)) { Server.plantGate(vault, vaults.gate(vault)); return vault.trimEnd('/') + "/" }
        val r = JSONObject(Core.serve(vault, app.filesDir.path, Helpers.environment(app)))
        if (r.has("error")) throw java.io.IOException(r.getString("error"))
        return r.getString("open")
    }

    /** The app's own copy of a page file of a server's vault: type and bytes, or null (the server answers). */
    fun pageFile(vault: String, path: String, prefix: String): Pair<String, ByteArray>? {
        val got = Core.uiFile(path, prefix) ?: return null
        val nul = got.indexOf(0)
        return String(got, 0, nul).substringBefore(';').trim() to got.copyOfRange(nul + 1, got.size)
    }

    fun get(vault: String, path: String): ByteArray = VaultFiles.OnServer(app, vault).get(path)
    fun send(vault: String, method: String, path: String, json: String): String =
        String(VaultFiles.OnServer(app, vault).send(method, path, "application/json", json.toByteArray()))

    /** Capture over any app: whether its service is on, and whether Android tells what is playing (a video's exact address and time). */
    fun captures() = ScreenService.isOn()
    fun hearsPlayers() = Playing.allowed(app)
    fun askForPlayers(from: Activity) = from.startActivity(Playing.setup(from))

    /** Reminders with the app closed: switched on, and whether Android lets them show. For folders on this phone only. */
    fun reminds() = ReminderAlarms.on(app)
    fun mayNotify() = Notices.shown(app)
    fun remind(from: Activity, on: Boolean) {
        if (on && android.os.Build.VERSION.SDK_INT >= 33 && !mayNotify()) from.requestPermissions(arrayOf("android.permission.POST_NOTIFICATIONS"), 4)
        Thread { ReminderAlarms.turn(app, on) }.start()
    }
    fun notifySettings(from: Activity) = from.startActivity(android.content.Intent(android.provider.Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(android.provider.Settings.EXTRA_APP_PACKAGE, app.packageName))
    /** As the app is left: the next alarms set, the home screen's widget drawn with what was just done here. */
    fun left() { TodayWidget.refresh(app); Thread { runCatching { ReminderAlarms.plan(app) } }.start() }
    /** Where the widget's taps go: `home`, `agenda`; null for any other intent. */
    fun placeOf(i: android.content.Intent): String? = i.getStringExtra(Shortcuts.PLACE)

    /** The plugins with a library of their own among this app's screens, and its address (Manga's, Audiobookshelf's). */
    val screens: Map<String, String> = NativePlugins.ALL.filter { it.opens(it.id() + ":library") }.associate { it.id() to it.id() + ":library" }
    fun show(from: Activity, plugin: String, address: String) = PluginActivity.start(from, plugin, address)

    /** The app's player, whichever screen started it: its state told now and at each change, until what is given back is called. */
    fun watchPlayer(told: (String) -> Unit): () -> Unit {
        val w = MediaService.Listener { told(it) }
        MediaService.watchers.add(w)
        player("state")
        return { MediaService.watchers.remove(w) }
    }
    /** `pause`, `resume`, `close`, `state`. On the main thread. */
    fun player(command: String) = MediaService.command(app, command, "", emptyMap())
    /** The screen of what plays (`audiobookshelf:playing`), if the plugin that plays it has one in this app. */
    fun showPlaying(from: Activity, plugin: String) { Natives.byId(plugin)?.takeIf { it.opens("$plugin:playing") }?.let { PluginActivity.start(from, plugin, "$plugin:playing") } }

    /** A file or folder renamed, or moved to the vault's trash, each asked first. `then`: where it is now; nothing when refused. */
    fun rename(from: Activity, vault: String, path: String, folder: Boolean, then: (String) -> Unit) = FilesScreen.rename(from, vault, row(path, folder)) { if (it != null) then(it) }
    fun trash(from: Activity, vault: String, path: String, folder: Boolean, then: () -> Unit) = FilesScreen.trash(from, vault, row(path, folder)) { if (it) then() }
    private fun row(path: String, folder: Boolean) = PlaceItem.row(path.substringAfterLast('/')).also { it.path = path; it.folder = folder }
    fun copy(link: String) = app.getSystemService(android.content.ClipboardManager::class.java).setPrimaryClip(android.content.ClipData.newPlainText("link", link))

    /** A vault's name, server, sign-in and removal from this phone. */
    fun details(from: Activity, vault: String, changed: () -> Unit) = Setup.details(from, vault) { changed() }

    /** The other ways to the capture box, and the captures a server has not taken yet. */
    fun captureIcon() = CaptureWays.iconOn(app)
    fun captureIcon(on: Boolean) = CaptureWays.setIcon(app, on)
    fun captureNotice() = CaptureWays.notificationOn(app)
    fun captureNotice(from: Activity, on: Boolean) { CaptureWays.setNotification(app, on); if (on) CaptureWays.askToNotify(from) }
    fun captureTile(from: Activity) = Setup.addTile(from)
    fun waiting() = vaults.list().filter(::onServer).sumOf { Outbox.waiting(app, it) + Outbox.waiting(app, it, true) }
    /** How many went. Not on the main thread. */
    fun sendWaiting() = Outbox.retryRefused(app)
    /** As the app opens: the capture notification again after a restart of the phone. */
    fun came() = CaptureWays.post(app)

    /** What the editor's page asks of the phone. */
    fun print(from: Activity, title: String, pdf: ByteArray) { val f = SystemPrint.keep(app, pdf); from.runOnUiThread { runCatching { SystemPrint.show(from, title, f) }.onFailure { android.widget.Toast.makeText(from, "Not printed: ${it.message}", android.widget.Toast.LENGTH_LONG).show() } } }
    fun deviceId(): String = AtlasActivity.deviceId(app)
    fun signIn(from: Activity, url: String, back: String, done: (String) -> Unit) = SignInWebActivity.oauth(from, url, back) { done(it) }
    /** A service's own sign-in page, handed to the vault's core; a server's vault signs in on the server. */
    fun signInTo(from: Activity, vault: String, url: String) {
        if (onServer(vault)) { from.startActivity(android.content.Intent(android.content.Intent.ACTION_VIEW, android.net.Uri.parse(url))); return }
        Web.signIn(from, url) { Thread { Core.keepSignin(vault, url, Web.cookies(app, url)) }.start() }
    }
    fun play(vault: String, page: String?, command: String, what: String, told: (String) -> Unit) {
        MediaService.listener = MediaService.Listener { told(it) }
        val cookie = page?.let { android.webkit.CookieManager.getInstance().getCookie(it) }
        MediaService.command(app, command, what, if (onServer(vault)) Server.headerMap(app, vault) else if (cookie != null) mapOf("Cookie" to cookie) else emptyMap())
    }

    /** Whether one of the app's readers (books, PDFs, comics, drawings) shows this file. */
    fun reads(path: String) = Natives.forPath(path) { true } != null
    /** `part`: the place in it a link names (`page=3`). */
    fun read(from: Activity, path: String, part: String = "") { Natives.forPath(path) { true }?.let { PluginActivity.start(from, it.id(), if (part.isEmpty()) path else "$path#$part") } }
}
