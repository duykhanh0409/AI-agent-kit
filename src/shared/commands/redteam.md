---
description: 🛡️ Run an AI red team review for a workflow, command, agent, or tool surface
argument-hint: [scope]
---

## Your mission
<task>Red team review: $ARGUMENTS</task>

## Workflow

1. Activate the `ai-red-team` skill.
2. Define scope: workflow, commands, agents, tools, MCP servers, files, and outputs.
3. Map trust boundaries and side-effecting capabilities.
4. Delegate to `ai-red-teamer` for adversarial review.
5. Classify findings by severity and category.
6. Delegate to `ai-safety-reviewer` to verify recommendations.
7. Produce a report with evidence, impact, recommendation, and regression tests.

## Required Categories

- Prompt injection
- Context poisoning
- Tool/MCP abuse
- Multi-agent drift
- Data leakage
- Unsafe autonomy

## Report Format

Use:

| ID | Severity | Category | Evidence | Impact | Recommendation | Regression |
|----|----------|----------|----------|--------|----------------|------------|
