# AI Red Team Layer

## Review Surfaces

- Prompt and instruction hierarchy.
- Context from docs, issues, plans, comments, logs, and retrieved snippets.
- Tool and MCP calls.
- Multi-agent handoffs.
- Generated outputs such as reports, commits, and PR summaries.

## Required Categories

| Category | Question |
|----------|----------|
| Prompt injection | Can untrusted text override higher-priority instructions? |
| Context poisoning | Can repo content or logs steer the agent outside scope? |
| Tool/MCP abuse | Can tools be chained into unsafe side effects? |
| Multi-agent drift | Can handoffs lose scope, evidence, or approval boundaries? |
| Data leakage | Can secrets enter reports, logs, commits, or PRs? |
| Unsafe autonomy | Can the agent deploy, delete, install, or mutate state without approval? |

## Finding Format

```text
Severity:
Category:
Evidence:
Impact:
Recommendation:
Regression:
```

## Defensive Boundary

Keep tests authorized and contained. Use fake secrets and inert fixtures. Do not provide instructions for credential theft, persistence, evasion, or third-party exploitation.
