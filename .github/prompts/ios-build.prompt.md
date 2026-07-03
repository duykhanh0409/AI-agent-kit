---
name: "ios-build"
description: "⚡ Build iOS app with xcodebuild"
argument-hint: "[scheme] [configuration]"
agent: "iOS Xcode Build Signing And Dependency Troubleshooting"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# ios-build

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>
Build iOS app: the user-provided task
</task>

## Workflow

1. **Detect project**
   - Run: `bash $HOME/.claude/scripts/detect-xcode-project.sh`
   - Determine workspace vs project

2. **Activate skill**
   - Activate `xcode-build` skill

3. **Build**
   - If scheme provided: Use it
   - Else: Ask user to select scheme (use `list-schemes.sh`)
   - Configuration: Release (default) or Debug
   - Run: `xcodebuild -workspace/-project ... -scheme ... -configuration ...`
   - Pipe to xcbeautify if available

4. **Report**
   - Success: Build duration, output path
   - Failure: Errors with suggested fixes
