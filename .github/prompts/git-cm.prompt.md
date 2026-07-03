---
name: "git-cm"
description: "⚡ Git commit (analyze changes + create message)"
argument-hint: "[files]"
agent: "Harness Coordinator"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# git-cm

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>Smart commit: the user-provided task</task>

## Workflow
1. `git status` + `git diff` to analyze changes
2. `git log --oneline -5` for commit style
3. Draft conventional commit message
4. Stage files + commit
Follow Git Safety Protocol. Never force push.
