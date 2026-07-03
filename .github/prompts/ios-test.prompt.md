---
name: "ios-test"
description: "⚡ Run iOS tests with XCTest"
argument-hint: "[scheme] [destination]"
agent: "Tester"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# ios-test

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>
Run iOS tests: the user-provided task
</task>

## Workflow

1. **Spawn agent**
   - Delegate to `tester` agent
   - Pass scheme and destination

2. **Agent tasks**
   - Run `xcodebuild test`
   - Parse results (xcbeautify)
   - Generate coverage report
   - Identify failing tests

3. **Report**
   - Pass/fail counts
   - Coverage percentage
   - Failed test details with fix suggestions
