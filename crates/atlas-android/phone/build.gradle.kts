// Atlas on Android (docs/guides/ANDROID.md, "The Android app"), one app in two flavours: `phone`, and `boox` for e-ink
// tablets. Kotlin and Compose screens; the Java (../android/java, the plugins' android/) is compiled in for what has no
// screen of its own here: the vaults, the sign-ins, the readers, the notepad. Built on GitHub (.github/workflows/phone.yml).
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

// the built-in plugins' list, by the script build-apk.sh uses
val pluginJava: List<String> = run {
    generated.resolve("org/atlas/capture").mkdirs()
    val p = ProcessBuilder("bash", "$repo/crates/atlas-android/native-plugins.sh", "$generated/org/atlas/capture/NativePlugins.java")
        .redirectError(ProcessBuilder.Redirect.INHERIT).start()
    val dirs = p.inputStream.bufferedReader().readLines().filter { it.isNotBlank() }
    check(p.waitFor() == 0) { "native-plugins.sh failed" }
    dirs
}

// the plugins' own launcher entries (Manga, Books…), as build-apk.sh makes them; their icons are among the parts
val launchers: File? = parts?.let {
    val out = generated.resolve("launchers").apply { mkdirs() }
    val p = ProcessBuilder("node", "$repo/scripts/dev/android-launchers.mjs", file("src/main/AndroidManifest.xml").path, "$out/AndroidManifest.xml", "$out/res",
        "$generated/org/atlas/capture/PluginLaunchers.java", "\${applicationId}").inheritIO().start()
    check(p.waitFor() == 0) { "android-launchers.mjs failed" }
    out
}
val appVersion = Regex("\\[workspace\\.package]\\s+version = \"([^\"]+)\"").find(repo.resolve("Cargo.toml").readText())!!.groupValues[1]

android {
    namespace = "org.atlas.phone"
    compileSdk = 36
    defaultConfig {
        minSdk = 26
        targetSdk = 35
        // minutes since 1970, as build-apk.sh numbers its own: every build is an update of the last
        versionCode = (System.currentTimeMillis() / 60_000).toInt()
        versionName = appVersion
        // x86_64 for the emulator, when the parts hold it (build-apk.sh --emulator)
        ndk { abiFilters += System.getenv("ATLAS_PHONE_ABIS")?.split(",") ?: listOf("arm64-v8a") }
    }
    // the package says which one it is, to the Java too (Edition.java); each updates the app it was before
    flavorDimensions += "device"
    productFlavors {
        create("phone") { dimension = "device"; applicationId = "org.atlas.app"; manifestPlaceholders["label"] = "Atlas" }
        create("boox") { dimension = "device"; applicationId = "org.atlas.boox"; manifestPlaceholders["label"] = "Atlas for Boox" }
    }
    sourceSets["main"].apply {
        java.srcDirs(listOf("../android/java", "../authelia/src/main/kotlin", generated.path) + pluginJava)
        launchers?.let { manifest.srcFile(it.resolve("AndroidManifest.xml")) }
        res.srcDirs(listOfNotNull("../android/res", parts?.resolve("res")?.path, launchers?.resolve("res")?.path))
        parts?.let { assets.srcDirs(it.resolve("assets")); jniLibs.srcDirs(it.resolve("lib")) }
    }
    sourceSets["test"].java.srcDirs("../authelia/src/test/kotlin")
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
    testOptions { unitTests { isIncludeAndroidResources = true; all {
        it.testLogging.exceptionFormat = org.gradle.api.tasks.testing.logging.TestExceptionFormat.FULL
        it.systemProperty("sun.net.http.allowRestrictedHeaders", "true") // off a phone, Java drops a browser's own headers
    } } }
}
kotlin { compilerOptions { jvmTarget.set(org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17) } }

dependencies {
    implementation(platform("androidx.compose:compose-bom:2025.10.01"))
    implementation("androidx.compose.material3:material3")
    implementation("androidx.compose.foundation:foundation")
    implementation("androidx.activity:activity-compose:1.11.0")
    implementation("androidx.lifecycle:lifecycle-runtime-compose:2.9.4")
    implementation("ru.noties:jlatexmath-android:0.2.0") // formulas drawn on the phone, no page and no network
    implementation("androidx.annotation:annotation:1.9.1")
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.10.2")
    testImplementation("junit:junit:4.13.2")
    testImplementation("org.json:json:20240303") // Android's own is empty off a phone
    testImplementation("org.robolectric:robolectric:4.16")
    testImplementation(platform("androidx.compose:compose-bom:2025.10.01"))
    testImplementation("androidx.compose.ui:ui-test-junit4")
    testImplementation("io.github.takahirom.roborazzi:roborazzi:1.52.0")
    testImplementation("io.github.takahirom.roborazzi:roborazzi-compose:1.52.0")
    debugImplementation("androidx.compose.ui:ui-test-manifest")
}
