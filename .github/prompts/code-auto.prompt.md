---
name: "code-auto"
description: "⚡⚡ Code auto-mode (skip confirmations)"
argument-hint: "[task]"
agent: "Developer"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# code-auto

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>Implement (auto): the user-provided task</task>

## Workflow
Same as /code but skip user confirmations.
developer only. Run build-only compile validation when practical. Do not delegate to tester, create test files, launch the app, or run test suites unless the user explicitly asks.
