---
name: "debug"
description: "⚡ Debug issue with systematic approach"
argument-hint: "[issue]"
agent: "Harness Coordinator"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# debug

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>Debug: the user-provided task</task>

## Workflow
1. Delegate to `developer` with debugging skill
2. Sequential: reproduce → analyze → fix → verify
3. Report: root cause, fix, prevention
