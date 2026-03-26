---
description: ⚡ Fix build errors, crashes, or bugs
argument-hint: [issue description]
---

## Your mission
<task>
Fix issue: $ARGUMENTS
</task>

## Workflow

1. **Classify issue**
   - Build error → Delegate to `build-doctor` agent
   - Crash → Delegate to `developer` + `ios-debugging` skill
   - Bug → Delegate to `developer` agent

2. **Agent tasks**
   - Analyze logs/code
   - Identify root cause
   - Implement fix
   - Verify fix works

3. **Test**
   - Run relevant tests, ensure no regressions

4. **Report**
   - Root cause, fix applied, files changed, test results
