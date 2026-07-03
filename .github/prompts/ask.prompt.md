---
name: "ask"
description: "⚡ Ask question about iOS/Swift"
argument-hint: "[question]"
agent: "Harness Coordinator"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# ask

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>Answer: the user-provided task</task>

## Workflow
Activate relevant skill based on question topic.
Quick answer without spawning agents.
Reference official Apple documentation.
