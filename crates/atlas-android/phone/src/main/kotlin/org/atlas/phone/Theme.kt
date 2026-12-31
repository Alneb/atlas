package org.atlas.phone

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.LocalOverscrollFactory
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.LocalRippleConfiguration
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Typography
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Density
import androidx.compose.ui.unit.sp
import org.atlas.capture.onEInk

/** One look: white and grey, green for what can be pressed, thin lines between things. */
private val Light = lightColorScheme(
    primary = Color(0xFF1F7A45), onPrimary = Color.White, primaryContainer = Color(0xFFE3F1E8), onPrimaryContainer = Color(0xFF12492A),
    secondary = Color(0xFF1F7A45), secondaryContainer = Color(0xFFE3F1E8), onSecondaryContainer = Color(0xFF12492A),
    background = Color.White, onBackground = Color(0xFF16181C), surface = Color.White, onSurface = Color(0xFF16181C),
    surfaceContainer = Color(0xFFF6F7F8), surfaceContainerHigh = Color(0xFFF0F1F3), surfaceContainerHighest = Color(0xFFE9EBEE), surfaceVariant = Color(0xFFF3F4F6), onSurfaceVariant = Color(0xFF5B616B),
    outline = Color(0xFFC4C8CF), outlineVariant = Color(0xFFE2E5E9), error = Color(0xFFC4303A),
)
private val Dark = darkColorScheme(
    primary = Color(0xFF86D1A0), onPrimary = Color(0xFF0C1A11), primaryContainer = Color(0xFF1F3527), onPrimaryContainer = Color(0xFFC3EBD0),
    secondary = Color(0xFF86D1A0), secondaryContainer = Color(0xFF1F3527), onSecondaryContainer = Color(0xFFC3EBD0),
    background = Color(0xFF15171A), onBackground = Color(0xFFE1E4E8), surface = Color(0xFF15171A), onSurface = Color(0xFFE1E4E8),
    surfaceContainer = Color(0xFF1B1E22), surfaceContainerHigh = Color(0xFF23272C), surfaceContainerHighest = Color(0xFF2B3036), surfaceVariant = Color(0xFF1F2327), onSurfaceVariant = Color(0xFF9DA4AE),
    outline = Color(0xFF454B54), outlineVariant = Color(0xFF2B3036), error = Color(0xFFF28B8F),
)

/** E-ink: black on white and nothing between, since the panel draws greys as dots; what is chosen is white on black. */
private val Paper = lightColorScheme(
    primary = Color.Black, onPrimary = Color.White, primaryContainer = Color(0xFFD6D6D6), onPrimaryContainer = Color.Black,
    secondary = Color.Black, secondaryContainer = Color.Black, onSecondaryContainer = Color.White,
    background = Color.White, onBackground = Color.Black, surface = Color.White, onSurface = Color.Black,
    surfaceContainer = Color.White, surfaceContainerHigh = Color.White, surfaceContainerHighest = Color.White, surfaceVariant = Color.White, onSurfaceVariant = Color.Black,
    outline = Color.Black, outlineVariant = Color.Black, error = Color.Black,
)

/** Whether this screen is e-ink: nothing fades or slides there, each step would be a refresh. */
val LocalEInk = staticCompositionLocalOf { false }

private val Words = Typography(
    headlineMedium = TextStyle(fontSize = 26.sp, lineHeight = 32.sp, fontWeight = FontWeight.SemiBold),
    titleLarge = TextStyle(fontSize = 21.sp, lineHeight = 28.sp, fontWeight = FontWeight.SemiBold),
    titleMedium = TextStyle(fontSize = 17.sp, lineHeight = 24.sp, fontWeight = FontWeight.SemiBold),
    titleSmall = TextStyle(fontSize = 13.sp, lineHeight = 18.sp, fontWeight = FontWeight.SemiBold),
    bodyLarge = TextStyle(fontSize = 16.sp, lineHeight = 24.sp),
    bodyMedium = TextStyle(fontSize = 14.sp, lineHeight = 20.sp),
    bodySmall = TextStyle(fontSize = 13.sp, lineHeight = 18.sp),
    labelMedium = TextStyle(fontSize = 12.sp, lineHeight = 16.sp, fontWeight = FontWeight.Medium),
)

/** The same for e-ink, stronger: with one black for everything, weight and size tell a title from what is under it. */
private val Printed = Words.copy(
    headlineMedium = Words.headlineMedium.copy(fontWeight = FontWeight.Bold), titleLarge = Words.titleLarge.copy(fontSize = 23.sp, lineHeight = 30.sp, fontWeight = FontWeight.Bold),
    titleMedium = Words.titleMedium.copy(fontSize = 19.sp, lineHeight = 26.sp, fontWeight = FontWeight.Bold), titleSmall = Words.titleSmall.copy(fontSize = 15.sp, lineHeight = 20.sp, fontWeight = FontWeight.Bold),
    bodyLarge = Words.bodyLarge.copy(fontWeight = FontWeight.Medium), bodyMedium = Words.bodyMedium.copy(fontSize = 15.sp, lineHeight = 21.sp, fontWeight = FontWeight.Medium),
    bodySmall = Words.bodySmall.copy(fontSize = 14.sp, lineHeight = 19.sp), labelMedium = Words.labelMedium.copy(fontSize = 13.sp, fontWeight = FontWeight.SemiBold),
)
/** How much larger everything is there. */
private const val LARGER = 1.3f

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun AtlasTheme(dark: Boolean = isSystemInDarkTheme(), eink: Boolean = onEInk(LocalContext.current), content: @Composable () -> Unit) {
    if (!eink) return MaterialTheme(colorScheme = if (dark) Dark else Light, typography = Words, content = content)
    val d = LocalDensity.current
    MaterialTheme(colorScheme = Paper, typography = Printed) {
        // larger, and never smaller for a small font chosen for the whole tablet: thin small letters go grey there; no ripple, no stretch at a list's end
        CompositionLocalProvider(LocalEInk provides true, LocalDensity provides Density(d.density * LARGER, maxOf(d.fontScale, 1f)), LocalRippleConfiguration provides null, LocalOverscrollFactory provides null, content = content)
    }
}
