package org.atlas.capture

import android.Manifest
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.graphics.PixelFormat
import android.os.Build
import android.os.Bundle
import android.view.ContextThemeWrapper
import android.view.Gravity
import android.view.KeyEvent
import android.view.WindowManager
import android.widget.FrameLayout
import androidx.compose.runtime.Composable
import androidx.compose.ui.platform.ComposeView
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleOwner
import androidx.lifecycle.LifecycleRegistry
import androidx.lifecycle.setViewTreeLifecycleOwner
import androidx.savedstate.SavedStateRegistry
import androidx.savedstate.SavedStateRegistryController
import androidx.savedstate.SavedStateRegistryOwner
import androidx.savedstate.setViewTreeSavedStateRegistryOwner
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import org.atlas.phone.Ask
import org.atlas.phone.AtlasTheme
import org.atlas.phone.CaptureActivity
import org.atlas.phone.CaptureFrame
import org.atlas.phone.CaptureHost
import org.atlas.phone.CaptureSaid
import org.atlas.phone.CaptureState
import org.atlas.phone.Dictation
import org.atlas.phone.Ear
import org.atlas.phone.MainActivity
import org.atlas.phone.R

/** The volume keys, the accessibility button and the tile: the screen read as in the first app, the new box over it. */
class CaptureService : ScreenService() {
    override fun onServiceConnected() { super.onServiceConnected(); float = CaptureFloat(this) }
    override fun onUnbind(i: Intent?): Boolean { float?.end(); float = null; return super.onUnbind(i) }
    override fun show(box: Intent) {
        val f = float
        // a window of the service holds a keyboard properly from Android 11 on
        if (f != null && Build.VERSION.SDK_INT >= 30) f.open(box) else startActivity(Intent(box).setClass(this, CaptureActivity::class.java))
    }
    override fun appCameUp(pkg: String) { float?.appCameUp(pkg) }

    companion object {
        /** The window over other apps, while the service is on. */
        var float: CaptureFloat? = null
            private set
    }
}

class CaptureQuickTile : CaptureTile() { override fun box(): Class<*> = CaptureActivity::class.java }

/** The box in a window over the app one was in, which keeps running: a video plays on, a page keeps its place. */
class CaptureFloat(private val service: Context) : CaptureHost {
    private val windows = service.getSystemService(WindowManager::class.java)
    private val work = Catching(service)
    private var box: Window? = null
    private var bar: Window? = null
    private var state: CaptureState? = null

    fun open(i: Intent) {
        val now = state
        if (box != null && now != null && now.open) { work.take(i, now); return } // open already: what is new joins it
        bar?.close(); bar = null
        show(work.box(i, this))
    }

    override fun show(s: CaptureState) {
        state = s; s.host = this
        bar?.close(); bar = null
        box?.close()
        box = Window(params(WindowManager.LayoutParams.MATCH_PARENT, 0).apply {
            softInputMode = WindowManager.LayoutParams.SOFT_INPUT_ADJUST_RESIZE or WindowManager.LayoutParams.SOFT_INPUT_STATE_ALWAYS_VISIBLE
            if (Build.VERSION.SDK_INT >= 30) { setFitInsetsTypes(0); layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_ALWAYS }
        }, { s.close() }) { CaptureFrame(s) }
    }

    /** The sheet slides away while the window already lets the touches through; the bar comes after it. */
    override fun leave(s: CaptureState) {
        val going = box ?: return tell(s)
        box = null
        going.letThrough()
        Catching.scope.launch { delay(200); going.close(); tell(s) }
    }

    /** The bar with what came of it, when there is something to say. */
    fun tell(s: CaptureState) {
        if (s.open || s.bar == null || box != null) return
        state = s; s.host = this
        bar?.close()
        bar = Window(params(WindowManager.LayoutParams.WRAP_CONTENT, WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE).apply { gravity = Gravity.BOTTOM or Gravity.CENTER_HORIZONTAL }, {}) {
            CaptureSaid(s) { bar?.close(); bar = null }
        }
    }

    /** Another app in front (home, a switch): the box goes, what was written kept. The keyboard and the system's own windows are not that. */
    fun appCameUp(pkg: String) {
        val s = state ?: return
        if (box == null || !s.open || pkg == s.app || pkg == service.packageName || pkg == "com.android.systemui" || CaptureOverlay.isKeyboard(service, pkg)) return
        s.close()
    }
    fun end() { box?.close(); bar?.close(); box = null; bar = null }

    override fun openNote(vault: String, path: String, line: Int) = service.startActivity(note(service, vault, path, line))

    override fun ask(s: CaptureState, what: Ask) {
        s.keepDraft()
        CaptureActivity.moving = s
        box?.close(); box = null
        service.startActivity(Intent(service, CaptureActivity::class.java).putExtra(CaptureActivity.ASK, what.name).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
    }

    override fun ear(heard: (String, Boolean) -> Unit, level: (Float) -> Unit, ended: (String?) -> Unit): Ear? {
        if (service.checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) { state?.let { ask(it, Ask.SPEECH) }; return null }
        return Dictation(service, heard, level, ended)
    }

    private fun params(width: Int, flags: Int) = WindowManager.LayoutParams(width, width, WindowManager.LayoutParams.TYPE_ACCESSIBILITY_OVERLAY, flags or WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN, PixelFormat.TRANSLUCENT).apply { title = "Capture" }

    /** A window with a Compose screen in it, which needs what an activity would give: a life and a saved state. */
    private inner class Window(private val at: WindowManager.LayoutParams, back: () -> Unit, content: @Composable () -> Unit) : SavedStateRegistryOwner {
        private val life = LifecycleRegistry(this)
        private val saved = SavedStateRegistryController.create(this)
        override val lifecycle: Lifecycle get() = life
        override val savedStateRegistry: SavedStateRegistry get() = saved.savedStateRegistry
        private val themed = ContextThemeWrapper(service, R.style.Phone)
        private val view = object : FrameLayout(themed) {
            override fun dispatchKeyEvent(e: KeyEvent): Boolean {
                if (e.keyCode != KeyEvent.KEYCODE_BACK) return super.dispatchKeyEvent(e)
                if (e.action == KeyEvent.ACTION_UP) back()
                return true
            }
        }
        private var shut = false

        init {
            saved.performRestore(null as Bundle?)
            life.currentState = Lifecycle.State.RESUMED
            view.setViewTreeLifecycleOwner(this)
            view.setViewTreeSavedStateRegistryOwner(this)
            view.addView(ComposeView(themed).apply { setContent { AtlasTheme { content() } } })
            windows.addView(view, at)
        }

        fun letThrough() {
            at.flags = at.flags or WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE or WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE
            if (!shut) windows.updateViewLayout(view, at)
        }
        fun close() {
            if (shut) return
            shut = true
            life.currentState = Lifecycle.State.DESTROYED
            windows.removeView(view)
        }
    }

    companion object {
        fun note(c: Context, vault: String, path: String, line: Int): Intent = Intent(c, MainActivity::class.java).putExtra("org.atlas.open", path).putExtra("org.atlas.vault", vault).putExtra("org.atlas.line", line)
            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP)
    }
}
