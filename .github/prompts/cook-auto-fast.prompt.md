---
name: "cook-auto-fast"
description: "⚡ Cook auto + fast (haiku agents)"
argument-hint: "[task]"
agent: "Harness Coordinator"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# cook-auto-fast

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>
Implement feature (fast auto): the user-provided task
</task>

## Workflow
Same as /cook:auto but force model: haiku for all subagents.
Skip research phase. Direct plan → code → test → review.
