---
name: "git-pr"
description: "⚡ Create GitHub pull request"
agent: "Harness Coordinator"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# git-pr

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>Create PR: the user-provided task</task>

## Workflow
1. `git status` + `git diff base...HEAD`
2. Analyze all commits on branch
3. Draft PR title + body (## Summary + ## Test plan)
4. `gh pr create`
5. Return PR URL
