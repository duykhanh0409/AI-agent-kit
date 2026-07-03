---
name: "plan-archive"
description: "⚡ Archive completed plan"
argument-hint: "[plan path]"
agent: "Planner"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# plan-archive

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>
Archive plan: the user-provided task
</task>

## Workflow
1. Read plan, verify status is completed
2. Write journal entries summarizing work done
3. Move plan to `plans/archive/`
4. Update plan status to archived
