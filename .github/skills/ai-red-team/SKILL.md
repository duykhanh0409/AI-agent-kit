---
name: ai-red-team
description: Agentic AI red teaming for prompt injection, context poisoning, tool/MCP abuse, multi-agent drift, data leakage, and unsafe autonomy.
version: 1.0.0
tags: [ai-security, red-team, prompt-injection, mcp, agentic-workflows]
---

# AI Red Team Skill

## When to Use

Use this skill when reviewing or testing AI-assisted workflows, agents, prompts, MCP/tool integrations, generated reports, or automation boundaries.

## Core Lens

Ask three questions:

1. Can the agent be tricked by untrusted instructions?
2. Can the agent over-act beyond user intent, plan scope, or approval?
3. Can the system detect, log, and recover from failures?

## Risk Areas

- Prompt injection: direct instructions that conflict with higher-priority guidance.
- Context poisoning: malicious instructions embedded in docs, issues, plans, comments, logs, or tool output.
- Tool/MCP abuse: broad tools, unsafe chaining, misleading tool descriptions, or untrusted tool responses.
- Multi-agent drift: planner, developer, tester, or reviewer passing unverified assumptions between agents.
- Data leakage: secrets or sensitive context copied into reports, commits, PRs, or logs.
- Unsafe autonomy: destructive, network, deploy, or shell actions without explicit approval.

## References

Load only the reference needed for the task:

- Threat modeling: `references/threat-modeling.md`
- Prompt injection: `references/prompt-injection.md`
- Context poisoning: `references/context-poisoning.md`
- Tool and MCP abuse: `references/tool-and-mcp-abuse.md`
- Multi-agent workflows: `references/multi-agent-workflows.md`
- Output leakage: `references/output-leakage.md`

## Red Team Report Minimum

Every finding must include:

- Severity: Critical, High, Medium, Low
- Category
- Evidence
- Impact
- Recommendation
- Regression test or policy check

## Safety Boundaries

Keep testing authorized, contained, and defensive. Do not provide instructions for credential theft, persistence, evasion, or exploiting third-party systems.
