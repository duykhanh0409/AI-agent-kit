---
name: "ios-fix"
description: "⚡ Fix build errors, crashes, or bugs"
argument-hint: "[issue description]"
agent: "Harness Coordinator"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# ios-fix

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>
Fix issue: the user-provided task
</task>

## Workflow

1. **Classify issue**
   - Build error → Delegate to `build-doctor` agent
   - Crash → Delegate to `developer` + `ios-debugging` skill
   - Bug → Delegate to `developer` agent

2. **Agent tasks**
   - Analyze logs/code
   - Identify root cause
   - Implement fix
   - Verify fix works

3. **Test**
   - Run relevant tests, ensure no regressions

4. **Report**
   - Root cause, fix applied, files changed, test results
