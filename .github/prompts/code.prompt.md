---
name: "code"
description: "⚡ Implement feature from plan"
argument-hint: "[task or plan path]"
agent: "Developer"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# code

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>Implement: the user-provided task</task>

## Workflow
1. Read plan (if path provided)
2. Delegate to `developer` agent
3. Run `tester` after implementation
4. Report: files changed, tests passed
