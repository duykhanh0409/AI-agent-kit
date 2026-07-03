---
name: "scout"
description: "⚡ Analyze codebase structure"
agent: "Harness Coordinator"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# scout

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>Scout codebase: the user-provided task</task>

## Workflow
1. Scan directory structure
2. Identify patterns, frameworks, architecture
3. Report: file counts, structure, dependencies, key files
