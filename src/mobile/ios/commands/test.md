---
description: ⚡ Run iOS tests with XCTest
argument-hint: [scheme] [destination]
---

## Your mission
<task>
Run iOS tests: $ARGUMENTS
</task>

## Workflow

1. **Spawn agent**
   - Delegate to `tester` agent
   - Pass scheme and destination

2. **Agent tasks**
   - Run `xcodebuild test`
   - Parse results (xcbeautify)
   - Generate coverage report
   - Identify failing tests

3. **Report**
   - Pass/fail counts
   - Coverage percentage
   - Failed test details with fix suggestions
