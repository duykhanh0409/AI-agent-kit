---
name: fix-hard
description: Deep diagnosis for complex Android issues
---

# Deep Fix

Comprehensive analysis and fix for complex Android issues.

## Usage
```
/fix-hard [issue]
```

## Issues
- `dependency` - Complex dependency conflicts
- `build` - Build system issues
- `runtime` - Runtime crashes
- `performance` - Performance problems

## Deep Analysis Workflow

### 1. Gather Information

```bash
# System info
./gradlew --version
echo $JAVA_HOME
echo $ANDROID_HOME

# Full dependency tree
./gradlew :app:dependencies > deps.txt

# Build with full logging
./gradlew assembleDebug --stacktrace --info > build.log 2>&1
```

### 2. Dependency Conflicts

```bash
# Find conflict path
./gradlew dependencyInsight --dependency okhttp --configuration releaseRuntimeClasspath

# Check for duplicate classes
./gradlew :app:checkReleaseDuplicateClasses
```

**Resolution strategies:**
```kotlin
configurations.all {
    resolutionStrategy {
        // Force version
        force("com.squareup.okhttp3:okhttp:4.12.0")

        // Fail on conflict
        failOnVersionConflict()

        // Prefer modules
        preferProjectModules()
    }
}
```

### 3. Build System Issues

```bash
# Validate wrapper
./gradlew wrapper --gradle-version 8.5

# Check for deprecations
./gradlew build --warning-mode all

# Configuration cache
./gradlew build --configuration-cache
```

### 4. Runtime Crashes

```bash
# Get crash logs
adb logcat *:E | grep -A 10 "FATAL EXCEPTION"

# Enable strict mode
StrictMode.enableDefaults()
```

### 5. Performance Issues

```bash
# Profile build
./gradlew assembleDebug --profile

# Analyze APK
./gradlew analyzeDebugApk

# Build scan
./gradlew build --scan
```

## Escalation

If issue persists:
1. Create minimal reproduction
2. Check Android issue tracker
3. Post to Stack Overflow with logs
4. Consider gradle-doctor agent
