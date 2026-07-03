---
description: Execute an approved plan through code, test, fix, and review.
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# Cook

Implement the user's approved plan end to end.

Workflow:

1. Restate the approved scope.
2. Inspect relevant files.
3. Implement focused changes.
4. Run targeted tests/build/lint.
5. Fix failures if they are in scope.
6. Review your own diff for correctness and risk.
7. Report changed files, tests run, results, and residual risk.

Do not deploy, install dependencies, touch credentials, or run destructive commands without explicit approval.
