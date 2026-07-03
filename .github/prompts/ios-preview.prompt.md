---
name: "ios-preview"
description: "⚡ Generate SwiftUI preview for view"
argument-hint: "[view name]"
agent: "Code Reviewer"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# ios-preview

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>
Generate SwiftUI preview: the user-provided task
</task>

## Workflow

1. **Find view**
   - Search for SwiftUI view file
   - If not found: Ask user for path

2. **Activate skill**
   - Activate `swiftui-components` skill

3. **Generate preview**
   - Create #Preview macro or PreviewProvider
   - Add sample data
   - Multiple device previews if requested
   - Dark mode variant

4. **Report**
   - Preview code added, file path, instructions for Xcode
