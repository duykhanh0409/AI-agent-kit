---
name: "ios-lint"
description: "⚡ Run SwiftLint on Swift code"
argument-hint: "[--fix] [path]"
agent: "Harness Coordinator"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# ios-lint

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>
Run SwiftLint: the user-provided task
</task>

## Workflow

1. **Check SwiftLint**
   - Verify: `which swiftlint`
   - If missing: Suggest `brew install swiftlint`

2. **Run lint**
   - Default: `swiftlint lint`
   - If --fix: `swiftlint --fix`
   - If path: `swiftlint lint --path <path>`

3. **Report**
   - Violations count (error, warning)
   - Top violations with suggestions
