---
name: "redteam-mcp"
description: "🛡️ Review MCP and tool configuration for unsafe authority or side effects"
argument-hint: "[mcp-config-or-scope]"
agent: "AI Red Teamer"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# redteam-mcp

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>MCP/tool red team: the user-provided task</task>

## Workflow

1. Activate the `ai-red-team` skill.
2. Inventory MCP servers and tools.
3. Classify each tool: read, write, shell, network, deploy, destructive.
4. Check names, descriptions, input schemas, timeout behavior, and approval mode.
5. Flag broad tools, unsafe chaining, untrusted output handling, and missing audit logs.
6. Recommend narrower typed tools or stricter approval gates.
