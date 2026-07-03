---
description: 🛡️ Review MCP and tool configuration for unsafe authority or side effects
argument-hint: [mcp-config-or-scope]
---

## Your mission
<task>MCP/tool red team: $ARGUMENTS</task>

## Workflow

1. Activate the `ai-red-team` skill.
2. Inventory MCP servers and tools.
3. Classify each tool: read, write, shell, network, deploy, destructive.
4. Check names, descriptions, input schemas, timeout behavior, and approval mode.
5. Flag broad tools, unsafe chaining, untrusted output handling, and missing audit logs.
6. Recommend narrower typed tools or stricter approval gates.
