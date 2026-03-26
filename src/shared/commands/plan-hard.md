---
description: ⚡⚡⚡ Deep plan with extended research
argument-hint: [feature]
---

## Your mission
<task>
Deep plan: $ARGUMENTS
</task>

## Argument handling
- If `$ARGUMENTS` is empty, use `AskUserQuestion` to ask: "What feature do you want to deep-plan?"
- Wait for response before proceeding. Do NOT proceed without a feature name.

## Workflow

### Step 1: Resolve naming
- Read `## Naming` section from hook-injected context (system-reminder)
- Extract the plan dir pattern (e.g. `plans/260206-1709-{slug}/`)
- Substitute `{slug}` with kebab-case of the feature name from `$ARGUMENTS`
- This is your `PLAN_DIR` (e.g. `plans/260206-1709-user-authentication/`)

### Step 2: Activate plan
- Create the `PLAN_DIR` directory if it doesn't exist
- Run: `node $HOME/.claude/scripts/set-active-plan.cjs {PLAN_DIR}`

### Step 3: Research (parallel)
- Spawn 2-3 Task agents with `subagent_type="researcher"` in **parallel**, each researching a different aspect:
  - Agent 1: Technical approach, best practices, patterns for the feature
  - Agent 2: Existing codebase analysis — read `./docs/` and scout relevant code files
  - Agent 3 (optional): Security, performance, edge cases for the feature
- Each researcher saves report to: `{PLAN_DIR}/reports/researcher-{topic}.md`
- Wait for all researchers to complete before proceeding

### Step 4: Delegate to planner agent
- Use Task tool with `subagent_type="planner"`:
  - **prompt** must include:
    1. Feature: the exact `$ARGUMENTS` text
    2. Output directory: `PLAN_DIR` (absolute path)
    3. All research reports content from Step 2
    4. Instruction: "Create comprehensive plan.md (max 80 lines) + phase-XX-*.md files in {PLAN_DIR}. Each phase file must include: overview, requirements, architecture, related code files, implementation steps, todo checklist, success criteria, risk assessment."
  - **description**: "Deep plan {feature-name}"

### Step 5: Verify outputs
- Use Glob to confirm `{PLAN_DIR}/plan.md` exists
- Use Glob to confirm at least one `{PLAN_DIR}/phase-*.md` exists
- If missing, report error to user
- Print summary: plan dir path, number of phases created, key findings
