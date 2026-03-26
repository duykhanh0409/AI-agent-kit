---
description: ⚡ Deploy to TestFlight or App Store
argument-hint: [beta|release]
---

## Your mission
<task>
Deploy app: $ARGUMENTS
</task>

## Workflow

1. **Spawn agent**
   - Delegate to `release-manager` agent

2. **Agent tasks**
   - Verify Fastfile exists
   - Run Fastlane lane (beta or release)
   - Upload to App Store Connect
   - Monitor submission status

3. **Report**
   - Build number, TestFlight/App Store status, submission errors
