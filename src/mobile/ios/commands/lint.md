---
description: ⚡ Run SwiftLint on Swift code
argument-hint: [--fix] [path]
---

## Your mission
<task>
Run SwiftLint: $ARGUMENTS
</task>

## Workflow

1. **Check SwiftLint**
   - Verify: `which swiftlint`
   - If missing: Suggest `brew install swiftlint`

2. **Run lint**
   - Default: `swiftlint lint`
   - If --fix: `swiftlint --fix`
   - If path: `swiftlint lint --path <path>`

3. **Report**
   - Violations count (error, warning)
   - Top violations with suggestions
