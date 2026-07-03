---
name: "ios-fix-fast"
description: "⚡ Quick fix (haiku, skip deep analysis)"
argument-hint: "[issue]"
agent: "Harness Coordinator"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# ios-fix-fast

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>Quick fix: the user-provided task</task>

## Workflow
Fast mode: haiku model, skip extensive tests.
Delegate to developer with model: haiku.
Run only directly related tests.
