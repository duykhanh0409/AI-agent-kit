---
name: "git-merge"
description: "⚡ Git merge with conflict resolution"
argument-hint: "[branch]"
agent: "Harness Coordinator"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# git-merge

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>Merge branch: the user-provided task</task>

## Workflow
1. `git merge <branch>`
2. If conflicts: delegate to developer for resolution
3. Run tests after merge
4. Report merge status
