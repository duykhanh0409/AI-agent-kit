---
name: "review-codebase"
description: "⚡⚡⚡ Review entire codebase"
agent: "Code Reviewer"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# review-codebase

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>Review codebase: the user-provided task</task>

## Workflow
1. Delegate to `code-reviewer` agent
2. Full audit: architecture, code quality, security, performance
3. Generate report with severity ratings
