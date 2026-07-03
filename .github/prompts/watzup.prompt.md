---
name: "watzup"
description: "⚡ Project status summary"
agent: "Harness Coordinator"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# watzup

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>Status report: the user-provided task</task>

## Workflow
Report: git status, active plan progress, recent commits,
test status (last run), build health, open issues.
