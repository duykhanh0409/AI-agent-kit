---
name: "brainstorm"
description: "⚡⚡ Brainstorm solutions before planning"
argument-hint: "[topic/idea]"
agent: "Brainstormer"
tools: ['search/codebase', 'search/usages', 'edit']
---

# brainstorm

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
Brainstorm: the user-provided task
</task>

## Argument handling
- If `the user-provided task` is empty, use `ask the user` to ask: "What do you want to brainstorm?"
- Wait for response before proceeding. Do NOT proceed without a topic.

## Workflow

### Step 1: Resolve naming
- Read `## Naming` section from hook-injected context (system-reminder)
- Extract the report naming pattern
- Generate report filename: `brainstorm-{YYMMDD}-{HHMM}-{slug}.md` in `plans/reports/`

### Step 2: Scout codebase
- Use the `Explore` agent or an equivalent Copilot custom agent (model: haiku) to gather context:
  - Read `./docs/` for project context (architecture, code standards, roadmap)
  - Identify relevant existing code, patterns, constraints
  - Identify app entry points, current UI stack, networking layer, state management, and build/test constraints when relevant
  - Keep it focused — only what's relevant to the brainstorm topic
- Summarize findings

### Step 3: Clarify scope
- If the topic is vague or ambiguous, use `ask the user` to ask 2-3 clarifying questions
- Refine the problem statement based on answers
- If topic is already clear, skip to Step 4

### Step 4: Research (parallel)
- Identify 2-3 technical aspects needing research
- Use parallel Copilot custom agents or subagents with `subagent_type="researcher"`:
  - Each researches a different aspect (approach, best practices, risks)
  - Reports save to `plans/reports/` if substantial
- Wait for all to complete
- If no research needed (well-understood topic), proceed with your expertise

### Step 5: Debate options
- List at least 3 viable architecture/workflow approaches
- For each option evaluate:
  - **Pros**: Benefits, strengths
  - **Cons**: Drawbacks, risks
  - **Effort**: Low / Medium / High
  - **Complexity**: Low / Medium / High
  - **File/module implications**
  - **Runtime/build-time risks**
- Create comparison table
- Recommend best approach with rationale

### Step 6: Build consensus
- Present recommended approach to user
- Use `ask the user` to confirm:
  - "Which approach do you prefer?" with options from Step 5
- Document the agreed approach
- Define high-level phases (3-7)
- Identify breaking changes if any
- List risks with mitigations
- Define success criteria

### Step 7: Save report
- Write brainstorm report using the file editing tools to the path from Step 1
- Use the Brainstormer agent's Brainstorm Report Template literally.
- The report must include executive summary, goals, non-goals, assumptions, constraints, existing project context, functional/non-functional requirements, 3+ architecture workflow candidates with text diagrams, decision matrix, recommended approach, fallback approach, proposed architecture overview, proposed file/module direction, implementation strategy preview, validation strategy, open questions, and next step.
- Do not use the short report format. Do not implement source code.
- Minimum quality bar: if a human cannot choose between approaches from the report, the report is not complete.

Reference shape:

```markdown
# Brainstorm: {Topic}

**Date:** {ISO date}
**Status:** Draft
**Decision:** Pending

## Executive Summary
...

## Existing Project Context
| Area | Findings | Implication |
|------|----------|-------------|

## Architecture Workflow Candidates
### Candidate A: {Name}
```text
...
```

## Decision Matrix
| Criteria | Candidate A | Candidate B | Candidate C |
|----------|-------------|-------------|-------------|

## Recommended Approach
...

## Implementation Strategy Preview
### Chunk 1: ...

## Next Step
Proceed to `/plan {topic}` after approach confirmation.
```

### Step 8: Transition
- Ask user: "Ready to create an implementation plan? I can run `/plan {topic}` now."
- If yes: inform user to run `/plan {topic}` with the brainstorm report as context
- If no: end session, report saved for later
