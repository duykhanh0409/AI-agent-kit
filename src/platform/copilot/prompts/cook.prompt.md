---
description: Execute an approved plan through implementation, build-only validation, optional tests, and review.
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# Cook

Implement the user's approved plan end to end.

Workflow:

1. Restate the approved scope.
2. Inspect relevant files.
3. Implement focused changes.
4. Run build-only compile validation when practical.
5. Do not launch the app, run UI tests, or run `xcodebuild test` unless the user explicitly asks.
6. Do not create new test files unless the approved plan explicitly includes a test-writing phase.
7. Fix build failures if they are in scope.
8. Review your own diff for correctness and risk.
9. Report changed files, build command/result, skipped tests, and residual risk.

Do not deploy, install dependencies, touch credentials, or run destructive commands without explicit approval.
