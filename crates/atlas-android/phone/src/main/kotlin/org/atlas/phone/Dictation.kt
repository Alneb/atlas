package org.atlas.phone

import android.content.Context
import android.content.Intent
import android.os.Build
import android.os.Bundle
import android.speech.RecognitionListener
import android.speech.RecognizerIntent
import android.speech.SpeechRecognizer
import java.util.Locale

/** Speech to words with the phone's own recogniser, in the phone's language: on the device where Android has it there
 *  (12 on), else the service the phone uses for its keyboard's microphone. Main thread only. */
class Dictation(private val context: Context, private val heard: (String, Boolean) -> Unit, private val level: (Float) -> Unit, private val ended: (String?) -> Unit) : Ear {
    private var on: SpeechRecognizer? = null
    private var alone = Build.VERSION.SDK_INT >= 31 && SpeechRecognizer.isOnDeviceRecognitionAvailable(context)

    override fun listen() {
        val r = if (alone && Build.VERSION.SDK_INT >= 31) SpeechRecognizer.createOnDeviceSpeechRecognizer(context) else SpeechRecognizer.createSpeechRecognizer(context)
        on = r
        r.setRecognitionListener(object : RecognitionListener {
            override fun onPartialResults(b: Bundle?) { if (on === r) first(b)?.let { heard(it, false) } }
            override fun onResults(b: Bundle?) { if (on !== r) return; first(b)?.let { heard(it, true) }; done(null) }
            override fun onRmsChanged(db: Float) { if (on === r) level(((db + 2) / 12).coerceIn(0f, 1f)) }
            override fun onError(code: Int) {
                if (on !== r) return
                // the device has the recogniser but not this language: the phone's usual service instead
                if (alone && Build.VERSION.SDK_INT >= 31 && (code == SpeechRecognizer.ERROR_LANGUAGE_NOT_SUPPORTED || code == SpeechRecognizer.ERROR_LANGUAGE_UNAVAILABLE)) {
                    alone = false; r.destroy(); on = null
                    if (SpeechRecognizer.isRecognitionAvailable(context)) { listen(); return }
                }
                done(why(code))
            }
            override fun onReadyForSpeech(b: Bundle?) {}
            override fun onBeginningOfSpeech() {}
            override fun onBufferReceived(b: ByteArray?) {}
            override fun onEndOfSpeech() {}
            override fun onEvent(type: Int, b: Bundle?) {}
        })
        r.startListening(Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH)
            .putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
            .putExtra(RecognizerIntent.EXTRA_LANGUAGE, Locale.getDefault().toLanguageTag())
            .putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true))
    }

    /** What was heard so far stays as it is written. */
    override fun stop() { val r = on; on = null; r?.destroy() }
    private fun done(why: String?) { stop(); ended(why) }
    private fun first(b: Bundle?) = b?.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION)?.firstOrNull()?.takeIf { it.isNotBlank() }

    private fun why(code: Int): String? = when (code) {
        SpeechRecognizer.ERROR_NO_MATCH, SpeechRecognizer.ERROR_SPEECH_TIMEOUT -> null // nothing was said
        SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS -> "Android does not let Atlas use the microphone."
        SpeechRecognizer.ERROR_NETWORK, SpeechRecognizer.ERROR_NETWORK_TIMEOUT, SpeechRecognizer.ERROR_SERVER -> "The device's speech service needs a connection."
        else -> "The device's speech service stopped (error $code)."
    }

    companion object {
        fun here(c: Context) = SpeechRecognizer.isRecognitionAvailable(c) || Build.VERSION.SDK_INT >= 31 && SpeechRecognizer.isOnDeviceRecognitionAvailable(c)
    }
}
