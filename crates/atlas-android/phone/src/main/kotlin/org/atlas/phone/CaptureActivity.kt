package org.atlas.phone

import android.Manifest
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Bundle
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.PickVisualMediaRequest
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.safeDrawing
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.lifecycle.lifecycleScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import org.atlas.capture.CaptureFloat
import org.atlas.capture.CaptureShots
import org.atlas.capture.Catching
import org.atlas.capture.Door
import org.atlas.capture.Sketch

/** The capture box as a screen of its own, over a see-through window: a share, the app's own button, and whatever only a
 *  screen may ask (a permission, the camera, a picture). */
class CaptureActivity : ComponentActivity(), CaptureHost {
    private lateinit var state: CaptureState
    private var drawing by mutableStateOf(false)
    private var marking by mutableStateOf(false)
    private val work by lazy { Catching(this) }

    private val speech = registerForActivityResult(ActivityResultContracts.RequestPermission()) { yes -> if (yes) state.hear() else Toast.makeText(this, "Android does not let Atlas use the microphone", Toast.LENGTH_LONG).show() }
    private val camera = registerForActivityResult(ActivityResultContracts.TakePicture()) { taken -> if (taken) add(listOf({ CaptureShots.taken(this) })) }
    private val pictures = registerForActivityResult(ActivityResultContracts.PickMultipleVisualMedia()) { all -> val names = HashSet<String>(); add(all.map { u -> { CaptureShots.copy(this, u, names) } }) }

    /** One after the other: two pictures of one name must not take the same one. */
    private fun add(all: List<() -> Picture?>) { lifecycleScope.launch { for (read in all) withContext(Dispatchers.IO) { read() }?.let { state.files = state.files + it } } }

    override fun onCreate(saved: Bundle?) {
        super.onCreate(saved)
        enableEdgeToEdge()
        val came = moving
        moving = null
        state = came?.also { it.host = this } ?: work.box(if (saved == null) intent else Intent(), this)
        setContent { AtlasTheme { Box(Modifier.fillMaxSize()) {
            CaptureFrame(state)
            BackHandler(state.open) { if (state.side == Side.WRITE) state.close() else state.back() }
            if (!state.open && state.bar != null) Box(Modifier.align(Alignment.BottomCenter).windowInsetsPadding(WindowInsets.safeDrawing)) { CaptureSaid(state) { finish() } }
            if (drawing) Sketch({ drawing = false; state.files = state.files + it }, { drawing = false; state.refused(it) }) { drawing = false }
            val shot = state.screen
            if (marking && shot != null) Sketch({ marking = false; state.screen = it; state.withScreen = true }, { marking = false; state.refused(it) }, shot.file) { marking = false }
        } } }
        if (saved == null) intent.getStringExtra(ASK)?.let { ask(state, Ask.valueOf(it)) }
    }
    override fun onNewIntent(i: Intent) {
        super.onNewIntent(i)
        if (state.open) work.take(i, state) else { moving = work.box(i, this); recreate() }
    }
    override fun onStop() { super.onStop(); if (state.host === this) state.keepDraft() }

    override fun show(s: CaptureState) {}
    /** The bar is the service's when it is on: this window would keep the app under it still. */
    override fun leave(s: CaptureState) {
        lifecycleScope.launch {
            delay(200)
            if (s.open) return@launch // not saved: back already
            val over = CaptureFloat.on()
            if (over != null) { s.host = over; over.tell(s); finish() } else if (s.bar == null) finish()
        }
    }
    override fun openNote(vault: String, path: String, line: Int) = startActivity(CaptureFloat.note(this, vault, path, line))

    override fun ask(s: CaptureState, what: Ask) { when (what) {
        Ask.FOLDERS -> Door(this).askForFolders(this)
        Ask.SPEECH -> speech.launch(Manifest.permission.RECORD_AUDIO)
        Ask.PHOTO -> try { camera.launch(CaptureShots.place(this)) } catch (e: android.content.ActivityNotFoundException) { Toast.makeText(this, "No camera app here", Toast.LENGTH_SHORT).show() }
        Ask.DRAWING -> drawing = true
        Ask.MARK -> marking = true
        Ask.PICTURE -> pictures.launch(PickVisualMediaRequest(ActivityResultContracts.PickVisualMedia.ImageOnly))
    } }
    override fun ear(heard: (String, Boolean) -> Unit, level: (Float) -> Unit, ended: (String?) -> Unit): Ear? {
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) { ask(state, Ask.SPEECH); return null }
        return Dictation(this, heard, level, ended)
    }

    companion object {
        const val ASK = "org.atlas.capture.ask"
        /** The box on its way here from its window over another app, whole: its text, its link, its pictures. */
        var moving: CaptureState? = null
    }
}
