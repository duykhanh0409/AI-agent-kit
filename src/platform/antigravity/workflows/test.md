---
description: "Run unit tests and report results (auto-detects iOS/Android)"
---

# Run Tests

## Step 1: Detect Platform
// turbo
ls *.xcworkspace *.xcodeproj 2>/dev/null && echo "PLATFORM=ios" || (ls build.gradle build.gradle.kts 2>/dev/null && echo "PLATFORM=android" || echo "PLATFORM=unknown")

## Step 2: Run Tests

### If iOS:
xcodebuild test -workspace *.xcworkspace -scheme <TEST_SCHEME> -destination 'platform=iOS Simulator,name=iPhone 16' -resultBundlePath ./TestResults.xcresult

### If Android:
./gradlew test --continue

## Step 3: Parse Results

### If iOS:
// turbo
xcrun xcresulttool get --path ./TestResults.xcresult --format json | head -100

### If Android:
// turbo
find . -name "TEST-*.xml" -path "*/test-results/*" | head -10

## Step 4: Report Summary
Summarize test results: passed, failed, skipped. For failures, provide file:line references and failure messages.
