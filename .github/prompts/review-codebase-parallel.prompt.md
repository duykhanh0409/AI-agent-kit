---
name: "review-codebase-parallel"
description: "⚡⚡⚡ Review codebase with parallel agents"
agent: "Code Reviewer"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# review-codebase-parallel

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>Parallel codebase review: the user-provided task</task>

## Workflow
1. Split codebase by module/layer
2. Spawn parallel code-reviewer agents per module
3. Merge findings into consolidated report
