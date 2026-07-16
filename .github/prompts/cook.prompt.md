---
name: "cook"
description: "⚡ End-to-end: plan → code → build-check → optional test → review"
argument-hint: "[task]"
agent: "Harness Coordinator"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# cook

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>
Implement feature end-to-end: the user-provided task
</task>

## Workflow

1. **Plan** → Delegate to `planner` agent
2. **Review plan** → User approval required
3. **Code** → Delegate to `developer` agent
4. **Build check** → Run compile-only validation when practical (`xcodebuild build`, `swift build`, or equivalent)
5. **Optional test** → Ask user before running test suites or creating test files
6. **Review** → Delegate to `code-reviewer` agent
7. **Report** → Summary of changed files, build-check result, skipped tests, and residual risk
