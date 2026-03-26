---
description: "Review code for quality, patterns, and best practices (auto-detects iOS/Android)"
---

# Code Review

## Step 1: Identify Changed Files
// turbo
git diff --name-only HEAD~1 | grep -E '\.(swift|kt|java|h|m)$' | head -20

## Step 2: Analyze Code Quality
For each changed file, check:
- Style guide compliance (Swift or Kotlin)
- Architecture adherence (MVVM, Clean Architecture)
- Error handling patterns
- Memory management (retain cycles / Context leaks)
- Thread safety

## Step 3: Run Static Analysis

### If iOS:
// turbo
swiftlint analyze 2>/dev/null | head -50

### If Android:
// turbo
./gradlew detekt ktlintCheck 2>/dev/null | head -50

## Step 4: Generate Review Report
Provide structured feedback:
- Critical issues (must fix)
- Warnings (should fix)
- Suggestions (nice to have)
- Positive observations (good patterns)

Use `$code-reviewer` agent patterns for comprehensive analysis.
