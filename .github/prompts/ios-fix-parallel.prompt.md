---
name: "ios-fix-parallel"
description: "⚡⚡ Fix multiple issues in parallel"
argument-hint: "[issue1, issue2, ...]"
agent: "Harness Coordinator"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# ios-fix-parallel

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>Fix issues in parallel: the user-provided task</task>

## Workflow
1. Parse issues list
2. Spawn parallel fix agents for independent issues
3. Merge results, run full test suite
