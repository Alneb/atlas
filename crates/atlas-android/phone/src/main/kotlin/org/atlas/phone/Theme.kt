package org.atlas.phone

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Typography
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp

/** One look: white and grey, green for what can be pressed, thin lines between things. */
private val Light = lightColorScheme(
    primary = Color(0xFF1F7A45), onPrimary = Color.White, primaryContainer = Color(0xFFE3F1E8), onPrimaryContainer = Color(0xFF12492A),
    secondaryContainer = Color(0xFFE3F1E8), onSecondaryContainer = Color(0xFF12492A),
    background = Color.White, onBackground = Color(0xFF16181C), surface = Color.White, onSurface = Color(0xFF16181C),
    surfaceContainer = Color(0xFFF6F7F8), surfaceContainerHigh = Color(0xFFF0F1F3), surfaceVariant = Color(0xFFF3F4F6), onSurfaceVariant = Color(0xFF5B616B),
    outline = Color(0xFFC4C8CF), outlineVariant = Color(0xFFE2E5E9), error = Color(0xFFC4303A),
)
private val Dark = darkColorScheme(
    primary = Color(0xFF86D1A0), onPrimary = Color(0xFF0C1A11), primaryContainer = Color(0xFF1F3527), onPrimaryContainer = Color(0xFFC3EBD0),
    secondaryContainer = Color(0xFF1F3527), onSecondaryContainer = Color(0xFFC3EBD0),
    background = Color(0xFF15171A), onBackground = Color(0xFFE1E4E8), surface = Color(0xFF15171A), onSurface = Color(0xFFE1E4E8),
    surfaceContainer = Color(0xFF1B1E22), surfaceContainerHigh = Color(0xFF23272C), surfaceVariant = Color(0xFF1F2327), onSurfaceVariant = Color(0xFF9DA4AE),
    outline = Color(0xFF454B54), outlineVariant = Color(0xFF2B3036), error = Color(0xFFF28B8F),
)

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

@Composable
fun AtlasTheme(dark: Boolean = isSystemInDarkTheme(), content: @Composable () -> Unit) =
    MaterialTheme(colorScheme = if (dark) Dark else Light, typography = Words, content = content)
