---
description: ⚡ Troubleshoot code signing issues
argument-hint: [issue description]
---

## Your mission
<task>
Fix code signing: $ARGUMENTS
</task>

## Workflow

1. **Spawn agent**
   - Delegate to `build-doctor` agent
   - Activate `xcode-build` skill (signing section)

2. **Agent tasks**
   - Analyze signing error
   - Check certificates: `security find-identity -v -p codesigning`
   - Check provisioning profiles
   - Verify team ID

3. **Report**
   - Root cause, fix steps, prevention tips
