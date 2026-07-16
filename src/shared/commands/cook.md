---
description: ⚡ End-to-end: plan → code → build-check → optional test → review
argument-hint: [task]
---

## Your mission
<task>
Implement feature end-to-end: $ARGUMENTS
</task>

## Workflow

1. **Plan** → Delegate to `planner` agent
2. **Review plan** → User approval required
3. **Code** → Delegate to `developer` agent
4. **Build check** → Run compile-only validation when practical (`xcodebuild build`, `swift build`, or equivalent)
5. **Optional test** → Ask user before running test suites or creating test files
6. **Review** → Delegate to `code-reviewer` agent
7. **Report** → Summary of changed files, build-check result, skipped tests, and residual risk
