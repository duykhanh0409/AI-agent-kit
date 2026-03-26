---
name: google-play-submission
description: Google Play Store submission - Play Console, release process, app signing
version: 1.0.0
languages: [kotlin]
platforms: [android]
tags: [play-store, release, signing, aab, app-bundle, versioning]
---

# Google Play Store Submission

Guide for releasing Android apps to Google Play Store.

## App Signing

### Play App Signing (Recommended)

Google manages your app signing key:

1. Generate upload key:
```bash
keytool -genkey -v -keystore upload-keystore.jks -keyalg RSA \
  -keysize 2048 -validity 10000 -alias upload
```

2. Configure in build.gradle.kts:
```kotlin
android {
    signingConfigs {
        create("release") {
            storeFile = file("upload-keystore.jks")
            storePassword = System.getenv("KEYSTORE_PASSWORD")
            keyAlias = "upload"
            keyPassword = System.getenv("KEY_PASSWORD")
        }
    }
    buildTypes {
        release {
            signingConfig = signingConfigs.getByName("release")
        }
    }
}
```

3. Enroll in Play App Signing in Play Console

### Version Management

```kotlin
android {
    defaultConfig {
        // Auto-increment versionCode from CI build number
        versionCode = System.getenv("BUILD_NUMBER")?.toIntOrNull() ?: 1
        versionName = "1.2.3"
    }
}
```

## Build AAB (Android App Bundle)

```bash
# Build release bundle
./gradlew bundleRelease

# Output: app/build/outputs/bundle/release/app-release.aab
```

## Play Console Setup

### Store Listing

Required assets:
- **App icon**: 512x512 PNG (32-bit, alpha channel)
- **Feature graphic**: 1024x500 PNG/JPEG
- **Screenshots**: 2-8 per device type (phone, tablet, wear)
- **Short description**: 80 characters max
- **Full description**: 4000 characters max

### Content Rating

Complete IARC questionnaire for content rating.

### Data Safety

Declare data collection practices:
- Data types collected (location, contacts, etc.)
- Purpose (app functionality, analytics, advertising)
- Sharing with third parties
- Security practices (encryption, deletion policy)

## Release Tracks

| Track | Purpose | Rollout |
|-------|---------|---------|
| Internal testing | Team testing | Immediate |
| Closed testing | Beta testers | Immediate |
| Open testing | Public beta | Immediate |
| Production | Public release | Staged (1% → 100%) |

### Staged Rollout

```
1% → 5% → 10% → 25% → 50% → 100%
```

Monitor crash rate and ANRs before each increase.

## Gradle Play Publisher Plugin

Automate releases:

```kotlin
// build.gradle.kts
plugins {
    id("com.github.triplet.play") version "3.8.6"
}

play {
    serviceAccountCredentials.set(file("play-service-account.json"))
    track.set("internal")
    releaseStatus.set(ReleaseStatus.COMPLETED)
}
```

Commands:
```bash
# Upload to internal track
./gradlew publishReleaseBundle

# Promote to production
./gradlew promoteArtifact --from-track internal --track production
```

## Pre-Launch Report

Play Console runs automated testing:
- **Accessibility**: TalkBack issues
- **Security**: Vulnerabilities
- **Stability**: Crashes, ANRs
- **Performance**: Startup time, memory

## In-App Updates

```kotlin
class UpdateManager(private val activity: Activity) {
    private val appUpdateManager = AppUpdateManagerFactory.create(activity)

    fun checkForUpdate() {
        appUpdateManager.appUpdateInfo.addOnSuccessListener { info ->
            if (info.updateAvailability() == UpdateAvailability.UPDATE_AVAILABLE) {
                if (info.isUpdateTypeAllowed(AppUpdateType.FLEXIBLE)) {
                    appUpdateManager.startUpdateFlowForResult(
                        info,
                        AppUpdateType.FLEXIBLE,
                        activity,
                        UPDATE_REQUEST_CODE
                    )
                }
            }
        }
    }
}
```

## Release Checklist

- [ ] Version code incremented
- [ ] Version name updated
- [ ] Release notes written
- [ ] ProGuard/R8 enabled
- [ ] Signing config correct
- [ ] AAB built and tested locally
- [ ] Data safety form completed
- [ ] Screenshots updated if UI changed
- [ ] Internal track tested
- [ ] Closed/Open testing completed
- [ ] Staged rollout planned
