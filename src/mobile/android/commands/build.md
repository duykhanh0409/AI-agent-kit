---
name: build
description: Build Android app with Gradle
---

# Build Android App

Build the Android application for debug or release.

## Usage
```
/build [variant]
```

## Variants
- `debug` (default) - Debug build
- `release` - Release build with signing

## Steps

1. **Detect Project**
   - Find `settings.gradle.kts` or `build.gradle.kts`
   - Identify app module

2. **Build Variant**
   ```bash
   # Debug
   ./gradlew assembleDebug

   # Release
   ./gradlew assembleRelease

   # AAB for Play Store
   ./gradlew bundleRelease
   ```

3. **Output**
   - APK: `app/build/outputs/apk/{variant}/app-{variant}.apk`
   - AAB: `app/build/outputs/bundle/{variant}/app-{variant}.aab`

## Common Issues

- **Signing not configured**: Add signingConfigs in build.gradle.kts
- **Java version mismatch**: Set `JAVA_HOME` to correct JDK
- **Dependency conflict**: Run `./gradlew dependencies` to diagnose
