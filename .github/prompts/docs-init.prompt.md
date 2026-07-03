---
name: "docs-init"
description: "⚡⚡⚡⚡ Initialize project docs structure"
agent: "Harness Coordinator"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# docs-init

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>Initialize docs: the user-provided task</task>

## Workflow
Create ./docs/ with: project-overview-pdr.md, code-standards.md, codebase-summary.md,
system-architecture.md, development-roadmap.md, project-changelog.md.
