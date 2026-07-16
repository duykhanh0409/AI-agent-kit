---
name: "plan"
description: "Create an iOS implementation plan with phase files."
argument-hint: "[feature]"
agent: "ios-planner"
model: "Claude Opus"
tools: ["search/codebase", "search/usages", "vscode/askQuestion"]
---

# Create an iOS Implementation Plan

## Your Mission

```text
Create plan: ${input:feature:What feature do you want to plan?}
```

Do not implement code. Produce a reviewed implementation plan that can be safely executed by `/cook`.

## Copilot Runtime Mapping

This prompt replaces the old `/plan` command.

- Old `AskUserQuestion` -> use `vscode/askQuestion` or ask directly in chat.
- Old `Task subagent_type="Explore"` -> scout with codebase search and focused reads.
- Old `Task subagent_type="planner"` -> this prompt runs with the `ios-planner` custom agent.
- Old active-plan hook -> write the selected plan path in the final answer; Copilot does not have the old Claude hook context.
- Old `model: opus` planner agent -> this prompt explicitly uses `model: "Claude Opus"` for high-reasoning planning.

## Argument Handling

- If the feature is empty, ask: `What feature do you want to plan?`
- Wait for the user's answer before proceeding.
- If the request references a brainstorm report, read/use that report as primary context.
- If the task is still vague, ask up to 3 clarifying questions before creating files.

## Workflow

### Step 1: Resolve Naming

- Generate a slug from the feature:
  - lowercase
  - kebab-case
  - remove punctuation
  - keep it short but recognizable
- Create a plan directory:

```text
plans/{YYMMDD-HHMM}-{slug}/
```

Example:

```text
plans/260716-2215-user-authentication/
```

This is `PLAN_DIR`.

### Step 2: Check Existing Plans

Search `plans/` for existing plan directories that appear to match the feature.

If found, ask:

```text
Continue existing plan at {path}, or create a new plan?
```

If the user chooses an existing plan:

- use that as `PLAN_DIR`
- update or extend it carefully
- preserve useful previous notes

### Step 3: Scout Codebase

Read or search for:

- `README.md`
- `docs/` if present
- brainstorm report if one exists
- relevant Swift files
- relevant tests
- Xcode project/workspace structure
- `Package.swift`, `Podfile`, or dependency manifests
- existing build/test commands in scripts, CI, Fastlane, or docs

Identify:

- affected modules
- architecture pattern
- UI stack
- state management
- dependencies
- test targets
- files likely to be modified or created
- risky integration points

Write scout findings into the plan, not as a separate generic dump.

### Step 4: Create `plan.md`

Write:

```text
{PLAN_DIR}/plan.md
```

Keep it concise, ideally under 120 lines unless the feature is unusually complex.

Required sections:

```markdown
# Plan: {Feature}

**Status:** pending
**Created:** {ISO date}
**Owner:** iOS

## Summary
{Feature description and chosen approach}

## Context
{Relevant codebase findings}

## Assumptions
- ...

## Open Questions
- ...

## Phases
| Phase | File | Status | Depends On |
| --- | --- | --- | --- |
| 01 | phase-01-*.md | pending | None |

## Dependencies
- ...

## Risks
| Risk | Mitigation |
| --- | --- |
| ... | ... |

## Validation Strategy
- Build:
- Tests:
- Lint:
- Manual QA:

## Handoff
Run `/cook {PLAN_DIR}` after user approval.
```

### Step 5: Create Phase Files

Create one or more:

```text
{PLAN_DIR}/phase-XX-{name}.md
```

Each phase file must contain:

```markdown
# Phase XX: {Name}

## Overview
- Priority: high/medium/low
- Status: pending
- Depends On: ...

## Requirements
### Functional
- ...

### Non-Functional
- ...

## Architecture
- System design decisions
- Component interactions
- Data flow
- Threading/main actor requirements
- Error handling strategy

## Related Code Files
### Files to Modify
- ...

### Files to Create
- ...

### Files to Delete
- ...

## Ownership Boundaries
- This phase owns:
- This phase must not modify:

## Implementation Steps
1. ...

## Tests
- Unit:
- UI:
- Regression:
- Manual:

## Todo
- [ ] ...

## Success Criteria
- ...

## Risk Assessment
| Risk | Mitigation |
| --- | --- |
| ... | ... |
```

### Step 6: Verify Outputs

Before finishing:

- Confirm `{PLAN_DIR}/plan.md` exists.
- Confirm at least one `{PLAN_DIR}/phase-*.md` exists.
- Confirm each phase has ownership boundaries.
- Confirm the validation strategy is specific to this app.

If files cannot be created, explain why and provide the complete plan content in the response.

## Output

Return:

- `PLAN_DIR`
- phases created
- key risks
- open questions
- recommended next command: `/cook {PLAN_DIR}` after approval
