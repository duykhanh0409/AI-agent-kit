---
name: "ios-sign"
description: "⚡ Troubleshoot code signing issues"
argument-hint: "[issue description]"
agent: "iOS Xcode Build Signing And Dependency Troubleshooting"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# ios-sign

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>
Fix code signing: the user-provided task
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
