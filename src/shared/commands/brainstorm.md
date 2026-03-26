---
description: ⚡⚡ Brainstorm solutions before planning
argument-hint: [topic/idea]
---

## Your mission
<task>
Brainstorm: $ARGUMENTS
</task>

## Argument handling
- If `$ARGUMENTS` is empty, use `AskUserQuestion` to ask: "What do you want to brainstorm?"
- Wait for response before proceeding. Do NOT proceed without a topic.

## Workflow

### Step 1: Resolve naming
- Read `## Naming` section from hook-injected context (system-reminder)
- Extract the report naming pattern
- Generate report filename: `brainstorm-{YYMMDD}-{HHMM}-{slug}.md` in `plans/reports/`

### Step 2: Scout codebase
- Use Task tool with `subagent_type="Explore"` (model: haiku) to gather context:
  - Read `./docs/` for project context (architecture, code standards, roadmap)
  - Identify relevant existing code, patterns, constraints
  - Keep it focused — only what's relevant to the brainstorm topic
- Summarize findings

### Step 3: Clarify scope
- If the topic is vague or ambiguous, use `AskUserQuestion` to ask 2-3 clarifying questions
- Refine the problem statement based on answers
- If topic is already clear, skip to Step 4

### Step 4: Research (parallel)
- Identify 2-3 technical aspects needing research
- Spawn parallel Task agents with `subagent_type="researcher"`:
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
- Use `AskUserQuestion` to confirm:
  - "Which approach do you prefer?" with options from Step 5
- Document the agreed approach
- Define high-level phases (3-7)
- Identify breaking changes if any
- List risks with mitigations
- Define success criteria

### Step 7: Save report
- Write brainstorm report using the Write tool to the path from Step 1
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
