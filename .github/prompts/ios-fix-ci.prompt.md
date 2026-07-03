---
name: "ios-fix-ci"
description: "⚡ Fix CI/CD pipeline issues"
argument-hint: "[CI error]"
agent: "Harness Coordinator"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# ios-fix-ci

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>Fix CI issue: the user-provided task</task>

## Workflow
1. Delegate to `build-doctor` agent
2. Analyze GitHub Actions / GitLab CI logs
3. Focus on build failures, signing, test environment
4. Fix and verify pipeline passes
