---
name: "plan-validate"
description: "⚡ Validate existing plan with critical questions"
argument-hint: "[plan path]"
agent: "Planner"
tools: ['search/codebase', 'search/usages', 'edit']
---

# plan-validate

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Planning-Only Guardrails

- This command is a planning command, not an implementation command.
- Do not modify source code, project files, app assets, tests, package manifests, lockfiles, or build configuration.
- Allowed writes only: markdown planning artifacts under `plans/`, `plans/reports/`, or `docs/knowledge/`.
- If Copilot proposes code changes, stop and explain that implementation belongs in `/cook` or `/code` after the plan is approved.
- The expected output is a markdown report/plan plus a short chat summary. No app code should change.

## Your mission
<task>
Validate plan: the user-provided task
</task>

## Workflow
1. Read existing plan
2. Ask 3-8 critical questions (assumptions, risks, tradeoffs, architecture)
3. Update plan based on answers
4. Output validation report
