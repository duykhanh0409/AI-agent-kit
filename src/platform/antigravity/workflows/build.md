---
description: "Build app for simulator/emulator or device (auto-detects iOS/Android)"
---

# Build App

## Step 1: Detect Platform
// turbo
ls *.xcworkspace *.xcodeproj 2>/dev/null && echo "PLATFORM=ios" || (ls build.gradle build.gradle.kts 2>/dev/null && echo "PLATFORM=android" || echo "PLATFORM=unknown")

## Step 2: List Build Targets

### If iOS:
// turbo
xcodebuild -list -json | head -50

### If Android:
// turbo
./gradlew tasks --group=build | head -20

## Step 3: Build

### If iOS (Simulator Debug):
xcodebuild -workspace *.xcworkspace -scheme <SCHEME> -destination 'platform=iOS Simulator,name=iPhone 16' -configuration Debug build

### If Android (Debug APK):
./gradlew assembleDebug

## Step 4: Report Build Status
Analyze build output for errors and warnings. Report success or failure with actionable details.
