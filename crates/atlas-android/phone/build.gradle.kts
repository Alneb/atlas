// The new phone app (docs/guides/ANDROID.md, "The new app"): Kotlin and Compose screens over the same core and the same
// way to a vault as the first app, whose Java (../android/java, the plugins' android/) is compiled in for what has no
// screen of its own: the vaults, the sign-ins, the readers. Built on GitHub (.github/workflows/phone.yml).
plugins {
    id("com.android.application") version "8.13.2"
    id("org.jetbrains.kotlin.android") version "2.2.21"
    id("org.jetbrains.kotlin.plugin.compose") version "2.2.21"
    id("io.github.takahirom.roborazzi") version "1.52.0"
}

val repo = file("../../..")
// what build-apk.sh leaves with ATLAS_PHONE_PARTS=<folder>: the core (lib/), the carried plugins (assets/), the icons (res/).
// Without it the app has its screens and no core: enough for the tests and the pictures.
val parts: File? = System.getenv("ATLAS_PHONE_PARTS")?.let(::File)
val generated = layout.buildDirectory.dir("native-plugins").get().asFile

// the built-in plugins' list, by the first app's own script
val pluginJava: List<String> = run {
    generated.resolve("org/atlas/capture").mkdirs()
    val p = ProcessBuilder("bash", "$repo/crates/atlas-android/native-plugins.sh", "$generated/org/atlas/capture/NativePlugins.java")
        .redirectError(ProcessBuilder.Redirect.INHERIT).start()
    val dirs = p.inputStream.bufferedReader().readLines().filter { it.isNotBlank() }
    check(p.waitFor() == 0) { "native-plugins.sh failed" }
    dirs
}

android {
    namespace = "org.atlas.phone"
    compileSdk = 36
    defaultConfig {
        applicationId = "org.atlas.phone"
        minSdk = 26
        targetSdk = 35
        versionCode = (System.currentTimeMillis() / 60_000).toInt()
        versionName = "0.1"
        ndk { abiFilters += "arm64-v8a" }
    }
    sourceSets["main"].apply {
        java.srcDirs(listOf("../android/java", generated.path) + pluginJava)
        res.srcDirs(listOfNotNull("../android/res", parts?.resolve("res")?.path))
        parts?.let { assets.srcDirs(it.resolve("assets")); jniLibs.srcDirs(it.resolve("lib")) }
    }
    signingConfigs {
        val key = repo.resolve("local/toolchains/atlas-debug.keystore")
        if (key.exists()) create("atlas") { storeFile = key; storePassword = "atlas-debug"; keyAlias = "atlas"; keyPassword = "atlas-debug" }
    }
    buildTypes {
        release {
            // not minified: the core calls Java by name, and the readers are found by theirs
            isMinifyEnabled = false
            signingConfig = signingConfigs.findByName("atlas") ?: signingConfigs.getByName("debug")
        }
    }
    compileOptions { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
    buildFeatures { compose = true }
    // the core runs the plugins' engines from the app's library folder: they must be files there
    packaging { jniLibs { useLegacyPackaging = true } }
    lint { checkReleaseBuilds = false }
    testOptions { unitTests { isIncludeAndroidResources = true; all { it.testLogging.exceptionFormat = org.gradle.api.tasks.testing.logging.TestExceptionFormat.FULL } } }
}
kotlin { compilerOptions { jvmTarget.set(org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17) } }

dependencies {
    implementation(platform("androidx.compose:compose-bom:2025.10.01"))
    implementation("androidx.compose.material3:material3")
    implementation("androidx.compose.foundation:foundation")
    implementation("androidx.activity:activity-compose:1.11.0")
    implementation("androidx.lifecycle:lifecycle-runtime-compose:2.9.4")
    implementation("ru.noties:jlatexmath-android:0.2.0") // formulas drawn on the phone, no page and no network
    testImplementation("junit:junit:4.13.2")
    testImplementation("org.robolectric:robolectric:4.16")
    testImplementation(platform("androidx.compose:compose-bom:2025.10.01"))
    testImplementation("androidx.compose.ui:ui-test-junit4")
    testImplementation("io.github.takahirom.roborazzi:roborazzi:1.52.0")
    testImplementation("io.github.takahirom.roborazzi:roborazzi-compose:1.52.0")
    debugImplementation("androidx.compose.ui:ui-test-manifest")
}
