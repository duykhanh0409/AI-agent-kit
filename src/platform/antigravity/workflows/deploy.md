---
description: "Deploy app via Fastlane/Gradle to store (auto-detects iOS/Android)"
---

# Deploy App

## Step 1: Detect Platform
// turbo
ls *.xcworkspace *.xcodeproj 2>/dev/null && echo "PLATFORM=ios" || (ls build.gradle build.gradle.kts 2>/dev/null && echo "PLATFORM=android" || echo "PLATFORM=unknown")

## Step 2: Check Deployment Setup

### If iOS:
// turbo
ls fastlane/Fastfile 2>/dev/null || echo "Fastlane not configured. Run: fastlane init"

### If Android:
// turbo
ls app/build.gradle* 2>/dev/null && echo "Gradle project found" || echo "No Gradle project found"

## Step 3: Deploy

### If iOS (TestFlight):
fastlane beta

### If Android (Internal Track):
./gradlew bundleRelease && echo "AAB ready for upload"

## Step 4: Monitor Upload
Check for signing issues, provisioning profile errors, or store API failures. Report upload status.

## Alternative: Production Release
- iOS: `fastlane release`
- Android: `./gradlew publishBundle` or upload via Play Console
