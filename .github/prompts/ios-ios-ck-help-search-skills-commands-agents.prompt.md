---
name: "ios-ios-ck-help-search-skills-commands-agents"
description: "\"iOS ClaudeKit help - search skills, commands, agents\""
argument-hint: "\"[query]\""
agent: "Harness Coordinator"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# ios-ios-ck-help-search-skills-commands-agents

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

# iOS ClaudeKit Help Command

Displays interactive help system for iOS ClaudeKit. Searches and displays available skills, commands, and agents with descriptions.

## Usage

```bash
/ios-ck-help-search-skills-commands-agents [query]
```

## Examples

Display full help:
```bash
/ios-ck-help-search-skills-commands-agents
```

Search for specific topic:
```bash
/ios-ck-help-search-skills-commands-agents test
```

Search for build-related items:
```bash
/ios-ck-help-search-skills-commands-agents build
```

## Output

Returns formatted help showing:
- Available Skills (with versions and descriptions)
- Available Commands (with argument hints)
- Available Agents (with roles and descriptions)
- Quick Start guide (when no search query provided)

## Implementation

Runs the interactive help parser script which:
1. Parses YAML frontmatter from SKILL.md files
2. Parses YAML frontmatter from command .md files
3. Parses YAML frontmatter from agent .md files
4. Filters results by optional search query
5. Formats output with sections and descriptions
