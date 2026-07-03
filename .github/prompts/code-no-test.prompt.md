---
name: "code-no-test"
description: "⚡ Code without running tests (prototyping)"
argument-hint: "[task]"
agent: "Developer"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# code-no-test

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>Implement (no test): the user-provided task</task>

## Workflow
Delegate to developer. Skip tester.
Use for prototyping and exploration only.
