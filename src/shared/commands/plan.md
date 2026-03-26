---
description: ⚡ Create implementation plan
argument-hint: [feature]
---

## Your mission
<task>
Create plan: $ARGUMENTS
</task>

## Argument handling
- If `$ARGUMENTS` is empty, use `AskUserQuestion` to ask: "What feature do you want to plan?"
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
- This sets the plan as active so hooks inject correct plan context

### Step 3: Check existing plans
- Use Glob to check if `plans/` has an existing plan matching the feature
- If found, ask user: "Continue existing plan at `{path}` or create new?"
- If user says continue, set `PLAN_DIR` to existing path and run `node $HOME/.claude/scripts/set-active-plan.cjs {PLAN_DIR}`

### Step 4: Scout codebase
- Use Task tool with `subagent_type="Explore"` to scout the project:
  - Read `./docs/` for project context (architecture, code standards)
  - Identify relevant existing code files for the feature
  - Report findings back

### Step 5: Delegate to planner agent
- Use Task tool with `subagent_type="planner"`:
  - **prompt** must include:
    1. Feature: the exact `$ARGUMENTS` text
    2. Output directory: `PLAN_DIR` (absolute path)
    3. Scout findings from Step 3
    4. Instruction: "Read ./docs/ for project context. Create plan.md + phase-XX-*.md files in {PLAN_DIR}. Substitute {slug} in naming pattern."
  - **description**: "Plan {feature-name}"

### Step 6: Verify outputs
- Use Glob to confirm `{PLAN_DIR}/plan.md` exists
- Use Glob to confirm at least one `{PLAN_DIR}/phase-*.md` exists
- If missing, report error to user
