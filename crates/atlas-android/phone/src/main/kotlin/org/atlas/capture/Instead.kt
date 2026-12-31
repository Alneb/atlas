package org.atlas.capture

import android.content.Context
import android.content.Intent

/** Apps made for one thing, which take the place of a plugin's screens here where they are installed. A vault's own files open here as before. */
object Instead {
    /** By plugin. The manifest names them too (`queries`): Android shows no others. */
    val APPS = mapOf("manga" to "io.github.alneb.tankobon")

    /** Its name, as the phone says it, where it is installed. */
    fun name(c: Context, plugin: String): String? = opens(c, plugin)?.component?.let { runCatching { c.packageManager.getApplicationLabel(c.packageManager.getApplicationInfo(it.packageName, 0)).toString() }.getOrNull() }

    fun opens(c: Context, plugin: String): Intent? = APPS[plugin]?.let { c.packageManager.getLaunchIntentForPackage(it) }
}
