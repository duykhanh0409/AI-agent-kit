---
name: "brainstorm"
description: "⚡⚡ Brainstorm solutions before planning"
argument-hint: "[topic/idea]"
agent: "Brainstormer"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# brainstorm

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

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
- List 2-4 viable approaches
- For each option evaluate:
  - **Pros**: Benefits, strengths
  - **Cons**: Drawbacks, risks
  - **Effort**: Low / Medium / High
  - **Complexity**: Low / Medium / High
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
- Use this format:

```markdown
# Brainstorm: {Topic}

**Date:** {ISO date}
**Status:** Agreed
**Decision:** Proceed

## Problem
{Clear problem statement}

## Options Evaluated
### Option A: {Name}
**Pros:** ...
**Cons:** ...

### Option B: {Name}
**Pros:** ...
**Cons:** ...

## Agreed Approach
{Chosen option + rationale}

## Phases
- Phase 1: ...
- Phase 2: ...

## Breaking Changes
{If any, otherwise "None"}

## Risks
| Risk | Mitigation |
|------|------------|
| ... | ... |

## Success Criteria
- [ ] ...

## Next Step
Proceed to `/plan {topic}` to create implementation plan.
```

### Step 8: Transition
- Ask user: "Ready to create an implementation plan? I can run `/plan {topic}` now."
- If yes: inform user to run `/plan {topic}` with the brainstorm report as context
- If no: end session, report saved for later
