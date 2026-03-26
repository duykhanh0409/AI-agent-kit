---
description: ⚡⚡ Fast plan (skip research)
argument-hint: [feature]
---

## Your mission
<task>
Quick plan: $ARGUMENTS
</task>

## Argument handling
- If `$ARGUMENTS` is empty, use `AskUserQuestion` to ask: "What feature do you want to quick-plan?"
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

### Step 3: Quick scout
- Use Task tool with `subagent_type="Explore"` (model: haiku) to quickly scout:
  - Read `./docs/` for project context
  - Identify key code files related to the feature
  - Keep it fast — no deep analysis

### Step 4: Delegate to planner agent
- Use Task tool with `subagent_type="planner"`, **model: sonnet**:
  - **prompt** must include:
    1. Feature: the exact `$ARGUMENTS` text
    2. Output directory: `PLAN_DIR` (absolute path)
    3. Scout findings from Step 2
    4. Instruction: "Skip deep research. Create plan.md + phase-XX-*.md files in {PLAN_DIR} based on scout findings and your expertise. Keep it concise."
  - **description**: "Fast plan {feature-name}"

### Step 5: Verify outputs
- Use Glob to confirm `{PLAN_DIR}/plan.md` exists
- If missing, report error to user
