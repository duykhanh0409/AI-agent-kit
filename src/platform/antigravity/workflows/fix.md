---
description: "Fix build errors, test failures, or lint issues (auto-detects iOS/Android)"
---

# Fix Issues

## Step 1: Identify Issue Type
Determine if issue is:
- Build error (compiler, linker, Gradle sync)
- Test failure (assertion, crash)
- Lint violation (style, complexity)

## Step 2: Gather Context

### If iOS:
// turbo
cat build.log 2>/dev/null | tail -50 || echo "No build log found"

### If Android:
// turbo
cat app/build/reports/lint-results.xml 2>/dev/null | head -50 || echo "No lint report found"

## Step 3: Analyze Error
Parse error messages, identify:
- File and line number
- Error type and description
- Related code context

## Step 4: Propose Fix
Generate targeted code changes. Use `$swift-patterns` / `$ios-debugging` (iOS) or `$kotlin-patterns` / `$android-debugging` (Android) skills as needed.

## Step 5: Verify Fix
After applying changes, re-run build or test to confirm resolution.
