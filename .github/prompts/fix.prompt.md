---
name: "fix"
description: "Diagnose and fix an iOS bug, crash, build error, test failure, or CI issue."
argument-hint: "[issue description]"
agent: "ios-build-doctor"
model: "Claude Sonnet"
tools: ["search/codebase", "search/usages", "edit", "runCommands", "vscode/askQuestion"]
---

# Fix an iOS Issue

## Your Mission

```text
Fix issue: ${input:issue:Paste the bug, build error, crash, failing test, or CI failure}
```

This prompt replaces the old iOS `/fix` command. It is for focused fixes, not broad refactors.

## Argument Handling

- If no issue is provided, ask the user to paste the bug, crash, build error, failing test, or CI log.
- If the issue is ambiguous, ask up to 3 clarifying questions.
- If the issue includes a command output, preserve the exact failing command and error text.
- If the issue might need secrets, provisioning profiles, certificates, or production config, ask before proceeding.

## Workflow

### Step 1: Classify the Issue

Classify into one primary type:

- **Build Error**: compiler, linker, project config, missing module, SPM, CocoaPods
- **Signing Error**: provisioning profile, certificate, entitlements, team ID
- **Test Failure**: XCTest, XCUITest, snapshot, async/flaky behavior
- **Crash**: runtime crash, fatal error, memory issue, nil/force unwrap
- **Bug**: incorrect behavior or regression
- **Lint/CI**: SwiftLint, formatting, CI-only environment issue

Then choose behavior:

- Build/signing/dependency -> use `ios-build-doctor` behavior
- Crash/debugging -> use `ios-debugging` and `swift-patterns` skill knowledge
- Logic bug -> use `ios-developer` behavior
- Test failure -> use `ios-tester` behavior

### Step 2: Reproduce or Inspect

Try to reproduce with the narrowest available command.

If reproduction is not possible:

- inspect logs and changed files
- identify the likely failing path
- state that reproduction was not possible before applying a fix

Collect:

- failing command
- error message
- affected file/line if available
- recent changed files if relevant
- scheme/target/destination if relevant

### Step 3: Analyze Root Cause

Before editing, explain the likely cause in one short paragraph.

Look for:

- unsafe Swift patterns
- API contract mismatch
- async timing/cancellation
- main-thread/UI violations
- missing dependency or import
- project target membership
- wrong scheme/configuration
- test fixture mismatch
- environment-specific CI behavior

### Step 4: Implement the Narrowest Safe Fix

Rules:

- Do not rewrite unrelated code.
- Do not add broad abstractions unless the bug requires it.
- Do not skip tests or weaken assertions to pass CI.
- Do not disable lint rules unless there is a documented reason.
- Do not change signing/team/cert settings broadly without user approval.
- Preserve existing architecture and naming.

For code changes:

- prefer safe optional handling
- preserve main actor/thread guarantees
- avoid force unwraps and force casts
- add dependency injection if needed for testability

### Step 5: Add Regression Coverage

Add or update tests when practical:

- unit test for logic bug
- regression test for crash path
- UI test for critical user flow
- async test for timing/cancellation issue
- no test only if the behavior is not realistically testable locally; explain why

### Step 6: Verify

Run targeted verification first:

```bash
xcodebuild build ...
xcodebuild test ...
swiftlint lint
```

Use project-specific commands when available.

If verification fails:

1. classify the new failure
2. fix the root cause
3. rerun the failing command

If blocked by environment:

- state the blocker
- include the command attempted
- include what can still be verified by inspection

### Step 7: Report

Final response must include:

- issue classification
- root cause
- fix applied
- files changed
- tests/build/lint run and results
- regression test added or reason not added
- remaining risk

## Stop Conditions

Stop and ask the user if:

- the fix requires credentials, certificates, provisioning profiles, or production config
- the issue requires changing app architecture beyond a narrow fix
- the requested workaround hides a real failure
- the same failure persists after reasonable targeted attempts
