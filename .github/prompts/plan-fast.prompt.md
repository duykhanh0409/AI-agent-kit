---
name: "plan-fast"
description: "⚡⚡ Fast plan (skip research)"
argument-hint: "[feature]"
agent: "Planner"
tools: ['search/codebase', 'search/usages', 'edit', 'runCommands', 'read/terminalLastCommand']
---

# plan-fast

> Adapted from the original agentic kit command workflow for Copilot prompt files.

## Copilot Adaptation

- Treat Claude-specific tool names as intent, not literal APIs.
- Use Copilot custom agents, skills, prompts, and available tools to perform equivalent steps.
- Ask before side-effecting shell, network, deploy, credential, or destructive actions.

## Your mission
<task>
Quick plan: the user-provided task
</task>

## Argument handling
- If `the user-provided task` is empty, use `ask the user` to ask: "What feature do you want to quick-plan?"
- Wait for response before proceeding. Do NOT proceed without a feature name.

## Workflow

### Step 1: Resolve naming
- Read `## Naming` section from hook-injected context (system-reminder)
- Extract the plan dir pattern (e.g. `plans/260206-1709-{slug}/`)
- Substitute `{slug}` with kebab-case of the feature name from `the user-provided task`
- This is your `PLAN_DIR` (e.g. `plans/260206-1709-user-authentication/`)

### Step 2: Activate plan
- Create the `PLAN_DIR` directory if it doesn't exist
- Run: `node $HOME/.claude/scripts/set-active-plan.cjs {PLAN_DIR}`

### Step 3: Quick scout
- Use the `Explore` agent or an equivalent Copilot custom agent (model: haiku) to quickly scout:
  - Read `./docs/` for project context
  - Identify key code files related to the feature
  - Keep it fast — no deep analysis

### Step 4: Delegate to planner agent
- Use the `planner` agent or an equivalent Copilot custom agent, **model: sonnet**:
  - **prompt** must include:
    1. Feature: the exact `the user-provided task` text
    2. Output directory: `PLAN_DIR` (absolute path)
    3. Scout findings from Step 2
    4. Instruction: "Skip deep research. Create plan.md + phase-XX-*.md files in {PLAN_DIR} based on scout findings and your expertise. Keep it concise."
  - **description**: "Fast plan {feature-name}"

### Step 5: Verify outputs
- Use file search to confirm `{PLAN_DIR}/plan.md` exists
- If missing, report error to user
