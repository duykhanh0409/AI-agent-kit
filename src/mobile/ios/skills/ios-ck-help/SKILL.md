---
name: ios-ck-help
description: "iOS ClaudeKit help and usage guide"
version: 1.0.0
activation-trigger: "user asks about iOS ClaudeKit usage, help, available commands, skills, or agents"
---

# iOS ClaudeKit Help Skill

Provides interactive help system for iOS ClaudeKit. Activated when users ask about available commands, skills, agents, or usage.

## Capabilities

- Parse and display all available skills from SKILL.md files
- Parse and display all available commands with descriptions
- Parse and display all available agents with roles
- Search functionality for finding specific topics
- Formatted output with quick start guide
- YAML frontmatter extraction from markdown files

## When Activated

This skill activates when users ask:
- "How do I use iOS ClaudeKit?"
- "What commands are available?"
- "What skills can I use?"
- "How do I fix my iOS project?"
- "What agents are available?"
- Any query about iOS ClaudeKit usage or features

## Usage Example

```
User: "How do I run tests?"
→ Skill displays help filtered for 'test' related commands
→ Shows /test command description and usage
```

## Implementation Details

- Parser: `src/scripts/ios-ck-interactive-help-parser-for-skills-commands-agents.py`
- Command: `src/commands/ios-ck-help-search-skills-commands-agents.md`
- Supports optional search query argument
- Returns formatted sections: Skills, Commands, Agents, Quick Start
- No external dependencies (uses standard library only)

## Output Format

```
## Skills
  skill-name
    skill description

## Commands
  /command-name [hint]
    command description

## Agents
  agent-name
    Role: agent role
    agent description

## Quick Start
  Basic commands and search instructions
```
