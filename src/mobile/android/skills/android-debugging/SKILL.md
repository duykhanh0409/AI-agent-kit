---
name: android-debugging
description: Android debugging with Logcat, Android Studio debugger, and Profiler
version: 1.0.0
languages: [kotlin]
platforms: [android]
tags: [debugging, logcat, profiler, memory, network, adb]
---

# Android Debugging

Tools and techniques for debugging Android applications.

## Logcat

### Structured Logging with Timber

```kotlin
// Setup in Application
class App : Application() {
    override fun onCreate() {
        super.onCreate()
        if (BuildConfig.DEBUG) {
            Timber.plant(Timber.DebugTree())
        } else {
            Timber.plant(CrashlyticsTree())
        }
    }
}

// Usage
Timber.d("User loaded: %s", user.id)
Timber.e(exception, "Failed to fetch users")
Timber.tag("Network").w("Retry attempt %d", retryCount)
```

### Logcat Filters

```bash
# Filter by tag
adb logcat -s MyApp:D

# Filter by priority (V, D, I, W, E, F)
adb logcat *:W

# Clear and follow
adb logcat -c && adb logcat

# Save to file
adb logcat -d > crash.log
```

## Android Studio Debugger

### Breakpoints
- **Line breakpoint**: Click left gutter
- **Conditional**: Right-click breakpoint → Condition
- **Exception**: Run → View Breakpoints → + → Kotlin/Java Exception

### Evaluate Expression
- During debug, select code → Evaluate Expression (Alt+F8)
- Modify variables in Variables panel

### Coroutine Debugger
Enable in Settings → Build → Debugger → Coroutine Debugger

## Memory Profiler

### Detecting Leaks

```kotlin
// Add LeakCanary (debug only)
debugImplementation("com.squareup.leakcanary:leakcanary-android:2.12")
```

### Memory Analysis
1. Open Profiler → Memory
2. Trigger action that might leak
3. Click "Capture heap dump"
4. Analyze retained objects

### Common Leak Patterns

```kotlin
// BAD: Activity reference in singleton
object Analytics {
    private var context: Context? = null // Leaks Activity!
}

// GOOD: Use ApplicationContext
object Analytics {
    private lateinit var context: Context

    fun init(context: Context) {
        this.context = context.applicationContext
    }
}
```

## Network Debugging

### OkHttp Logging

```kotlin
val client = OkHttpClient.Builder()
    .addInterceptor(HttpLoggingInterceptor().apply {
        level = if (BuildConfig.DEBUG)
            HttpLoggingInterceptor.Level.BODY
        else
            HttpLoggingInterceptor.Level.NONE
    })
    .build()
```

### Charles/Proxyman Setup

1. Export certificate from proxy app
2. Push to device: `adb push charles.pem /sdcard/`
3. Install: Settings → Security → Install certificate
4. Add network security config:

```xml
<!-- res/xml/network_security_config.xml -->
<network-security-config>
    <debug-overrides>
        <trust-anchors>
            <certificates src="user" />
        </trust-anchors>
    </debug-overrides>
</network-security-config>
```

## ADB Commands

```bash
# Device info
adb devices
adb shell getprop ro.build.version.sdk

# Install/Uninstall
adb install -r app.apk
adb uninstall com.example.app

# Screenshots/Recording
adb exec-out screencap -p > screen.png
adb shell screenrecord /sdcard/demo.mp4

# Clear app data
adb shell pm clear com.example.app

# Monkey testing
adb shell monkey -p com.example.app -v 1000
```

## StrictMode (Debug)

```kotlin
if (BuildConfig.DEBUG) {
    StrictMode.setThreadPolicy(
        StrictMode.ThreadPolicy.Builder()
            .detectDiskReads()
            .detectDiskWrites()
            .detectNetwork()
            .penaltyLog()
            .build()
    )
    StrictMode.setVmPolicy(
        StrictMode.VmPolicy.Builder()
            .detectLeakedClosableObjects()
            .detectActivityLeaks()
            .penaltyLog()
            .build()
    )
}
```
