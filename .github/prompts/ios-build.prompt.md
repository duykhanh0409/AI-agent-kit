---
name: "ios-build"
description: "⚡ Build-check iOS app with xcodebuild"
argument-hint: "[scheme] [configuration]"
agent: "iOS Xcode Build Signing And Dependency Troubleshooting"
tools: ['search/codebase', 'search/usages', 'runCommands', 'read/terminalLastCommand']
---

# ios-build

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>
Build-check iOS app: the user-provided task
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
   - Configuration: Debug by default for implementation checks
   - Run build-only validation: `xcodebuild build -workspace/-project ... -scheme ... -configuration Debug`
   - Do not run `xcodebuild test`
   - Do not launch the app or boot simulator just to inspect UI
   - Pipe to xcbeautify if available

4. **Report**
   - Success: Build duration and compile status
   - Failure: Errors with suggested fixes
