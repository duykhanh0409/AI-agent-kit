---
name: "code"
description: "⚡ Implement feature from plan"
argument-hint: "[task or plan path]"
agent: "Developer"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# code

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>Implement: the user-provided task</task>

## Workflow
1. Read plan (if path provided)
2. Delegate to `developer` agent
3. Run build-only compile validation when practical:
   - iOS: `xcodebuild build` or `swift build`
   - Android: `./gradlew assemble...` or compile-only task
4. Do not run test suites or launch the app unless the user explicitly asks
5. Do not create new test files unless the approved plan explicitly requests tests
6. Report: files changed, build/compile check result, residual risk
