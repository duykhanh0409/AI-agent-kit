---
name: "ios-deploy"
description: "⚡ Deploy to TestFlight or App Store"
argument-hint: "[beta|release]"
agent: "iOS Fastlane App Store Release And Deployment"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# ios-deploy

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>
Deploy app: the user-provided task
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
