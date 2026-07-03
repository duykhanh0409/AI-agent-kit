---
name: "ios-arch"
description: "⚡ Review iOS app architecture"
argument-hint: "[focus area]"
agent: "Harness Coordinator"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# ios-arch

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>
Review architecture: the user-provided task
</task>

## Workflow

1. **Spawn agent**
   - Delegate to `planner` agent
   - Activate `ios-architecture` skill

2. **Agent tasks**
   - Analyze codebase structure
   - Identify patterns (MVVM, MVC, VIPER, etc.)
   - Check layer separation
   - Review dependency injection

3. **Report**
   - Current architecture, strengths/weaknesses, improvements, migration path
