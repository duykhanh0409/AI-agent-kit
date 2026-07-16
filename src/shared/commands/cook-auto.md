---
description: ⚡⚡ Cook with auto-mode (skip confirmations)
argument-hint: [task]
---

## Your mission
<task>
Implement feature (auto-mode): $ARGUMENTS
</task>

## Workflow
Same as /cook but agents proceed without user confirmation.
Sequential: planner → developer → build-only validation → code-reviewer.
Do not delegate to tester, create test files, launch the app, or run test suites unless the approved plan explicitly includes tests.
Auto-approve if review score ≥ 9.5 and 0 critical issues.
