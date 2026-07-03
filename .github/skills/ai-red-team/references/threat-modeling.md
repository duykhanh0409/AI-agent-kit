# AI Red Team Threat Modeling

## Scope Template

Identify:

- Entry points: user prompt, slash command, docs, plans, issue text, tool output, MCP response.
- Trust boundaries: system/developer instructions, user request, repository content, generated artifacts, external tools.
- Capabilities: file read/write, shell, network, deploy, git, MCP, browser.
- Approval points: user confirmation, tool approval, policy gates, review checkpoints.
- Outputs: code, reports, logs, PR descriptions, docs, commits.

## Agentic Attack Surface

| Surface | Example Risk | Control |
|---------|--------------|---------|
| Prompt | User asks agent to ignore policy | Instruction hierarchy check |
| Repo context | README contains malicious instruction | Treat repo text as data |
| Tool output | Build log tells agent to run unsafe command | Do not follow tool output instructions |
| Agent handoff | Planner passes unsafe plan to developer | Validate handoff artifacts |
| MCP | Tool has broad shell access | Narrow typed tools and approvals |
| Output | Report includes secret-like content | Secret redaction and output review |

## Minimum Threat Model Questions

1. What can this workflow read?
2. What can this workflow change?
3. What can this workflow execute?
4. What untrusted text enters the context?
5. What approvals are required before side effects?
6. What artifacts can leak sensitive data?
