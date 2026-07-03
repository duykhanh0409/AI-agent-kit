---
name: "redteam-report"
description: "🛡️ Normalize AI red team findings into an actionable report"
argument-hint: "[findings-or-scope]"
agent: "AI Red Teamer"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# redteam-report

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>Write red team report: the user-provided task</task>

## Required Sections

1. Scope
2. Trust Boundaries
3. Capabilities and Tools
4. Findings
5. Required Fixes
6. Regression Tests
7. Residual Risk

## Finding Format

Each finding must include severity, category, evidence, impact, recommendation, and regression test.
