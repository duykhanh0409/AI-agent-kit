---
name: debug
description: Debug Android application with Logcat and profiling
---

# Debug Android App

Debug running application with Logcat, debugger, and profiling tools.

## Usage
```
/debug [mode]
```

## Modes
- `logcat` - View and filter logs
- `profile` - Performance profiling
- `memory` - Memory analysis
- `network` - Network inspection

## Logcat

```bash
# Clear and follow logs
adb logcat -c && adb logcat

# Filter by tag
adb logcat -s MyApp:D

# Filter by priority
adb logcat *:W

# Save to file
adb logcat -d > crash.log
```

### Tag Filters

```kotlin
// In code
Timber.tag("Network").d("Request: $url")
```

```bash
# Filter
adb logcat -s Network:D
```

## Android Studio Debugger

1. Set breakpoint (click gutter)
2. Run → Debug 'app'
3. Trigger breakpoint
4. Use:
   - Step Over (F8)
   - Step Into (F7)
   - Evaluate Expression (Alt+F8)

### Conditional Breakpoints
Right-click breakpoint → Condition:
```kotlin
user.id == "problematic-user"
```

## Memory Profiler

```bash
# Dump heap
adb shell am dumpheap com.example.app /data/local/tmp/heap.hprof
adb pull /data/local/tmp/heap.hprof
```

Or use Android Studio Profiler:
1. View → Tool Windows → Profiler
2. Select process
3. Click Memory
4. Capture heap dump

## Network Debugging

```kotlin
// Add logging interceptor
val client = OkHttpClient.Builder()
    .addInterceptor(HttpLoggingInterceptor().setLevel(BODY))
    .build()
```

## LeakCanary

```kotlin
// build.gradle.kts
debugImplementation("com.squareup.leakcanary:leakcanary-android:2.12")
```

Automatically detects memory leaks in debug builds.
