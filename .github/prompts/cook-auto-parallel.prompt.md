---
name: "cook-auto-parallel"
description: "⚡⚡⚡ Cook with parallel execution"
argument-hint: "[task]"
agent: "Harness Coordinator"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# cook-auto-parallel

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>
Implement feature (parallel): the user-provided task
</task>

## Workflow
1. **Plan** → planner identifies independent work units
2. **Code** → Spawn parallel developer agents per unit
3. **Test** → Parallel tester per module
4. **Review** → code-reviewer on merged result
Ensure no file conflicts between parallel agents.
