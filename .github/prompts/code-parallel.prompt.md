---
name: "code-parallel"
description: "⚡⚡⚡ Code multiple features in parallel"
argument-hint: "[feature1, feature2, ...]"
agent: "Developer"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# code-parallel

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>Parallel implement: the user-provided task</task>

## Workflow
1. Parse feature list
2. Spawn parallel developer agents (ensure no file conflicts)
3. tester on merged result
