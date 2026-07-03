---
name: "ios-fix-ui"
description: "⚡⚡ Fix UI-specific issues"
argument-hint: "[UI issue]"
agent: "iOS SwiftUI UIKit UI Builder"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# ios-fix-ui

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>Fix UI issue: the user-provided task</task>

## Workflow
Delegate to `ui-builder` agent with `swiftui-components` or `uikit-patterns` skill.
Focus on layout, rendering, animations, responsiveness.
