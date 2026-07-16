---
name: "cook-auto"
description: "⚡⚡ Cook with auto-mode (skip confirmations)"
argument-hint: "[task]"
agent: "Harness Coordinator"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# cook-auto

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>
Implement feature (auto-mode): the user-provided task
</task>

## Workflow
Same as /cook but agents proceed without user confirmation.
Sequential: planner → developer → build-only validation → code-reviewer.
Do not delegate to tester, create test files, launch the app, or run test suites unless the approved plan explicitly includes tests.
Auto-approve if review score ≥ 9.5 and 0 critical issues.
