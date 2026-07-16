---
description: ⚡ Implement feature from plan
argument-hint: [task or plan path]
---

## Your mission
<task>Implement: $ARGUMENTS</task>

## Workflow
1. Read plan (if path provided)
2. Delegate to `developer` agent
3. Run build-only compile validation when practical:
   - iOS: `xcodebuild build` or `swift build`
   - Android: `./gradlew assemble...` or compile-only task
4. Do not run test suites or launch the app unless the user explicitly asks
5. Do not create new test files unless the approved plan explicitly requests tests
6. Report: files changed, build/compile check result, residual risk
