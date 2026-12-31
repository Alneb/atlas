package org.atlas.capture

import android.content.ComponentName
import android.content.Intent
import android.content.IntentFilter
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.RuntimeEnvironment
import org.robolectric.Shadows.shadowOf
import org.robolectric.annotation.Config

@RunWith(RobolectricTestRunner::class)
@Config(sdk = [35], application = android.app.Application::class)
class InsteadTest {
    @Test fun `an app made for it opens only where it is installed`() {
        val c = RuntimeEnvironment.getApplication()
        assertNull(Instead.opens(c, "manga"))
        val main = ComponentName("io.github.alneb.tankobon", "io.github.alneb.tankobon.Main")
        shadowOf(c.packageManager).apply { addActivityIfNotPresent(main); addIntentFilterForActivity(main, IntentFilter(Intent.ACTION_MAIN).apply { addCategory(Intent.CATEGORY_LAUNCHER) }) }
        assertEquals("io.github.alneb.tankobon", Instead.opens(c, "manga")?.component?.packageName)
        assertNull(Instead.opens(c, "audiobookshelf"))
    }
}
