---
description: "Run linter to check code style (auto-detects iOS/Android)"
---

# Run Linter

## Step 1: Detect Platform
// turbo
ls *.xcworkspace *.xcodeproj 2>/dev/null && echo "PLATFORM=ios" || (ls build.gradle build.gradle.kts 2>/dev/null && echo "PLATFORM=android" || echo "PLATFORM=unknown")

## Step 2: Run Linter

### If iOS:
// turbo
which swiftlint && swiftlint lint --reporter json 2>/dev/null | head -200 || echo "SwiftLint not installed. Install with: brew install swiftlint"

### If Android:
// turbo
./gradlew ktlintCheck detekt 2>/dev/null | head -200

## Step 3: Report Issues
Summarize lint violations by severity (error, warning). Group by file and suggest fixes for common issues.
