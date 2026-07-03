---
name: "ios-fix-hard"
description: "⚡⚡⚡ Deep fix with debugging analysis"
argument-hint: "[issue]"
agent: "Harness Coordinator"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# ios-fix-hard

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>Deep fix: the user-provided task</task>

## Workflow
1. Delegate to `build-doctor` or `developer` with `ios-debugging` skill
2. Use Instruments analysis if performance issue
3. Root cause analysis → fix → comprehensive testing
