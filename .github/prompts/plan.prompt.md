---
name: "plan"
description: "⚡ Create implementation plan"
argument-hint: "[feature]"
agent: "Planner"
tools: ['search/codebase', 'search/usages', 'edit']
---

# plan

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
Create plan: the user-provided task
</task>

## Argument handling
- If `the user-provided task` is empty, use `ask the user` to ask: "What feature do you want to plan?"
- Wait for response before proceeding. Do NOT proceed without a feature name.

## Workflow

### Step 1: Resolve naming
- Read `## Naming` section from hook-injected context (system-reminder)
- Extract the plan dir pattern (e.g. `plans/260206-1709-{slug}/`)
- Substitute `{slug}` with kebab-case of the feature name from `the user-provided task`
- This is your `PLAN_DIR` (e.g. `plans/260206-1709-user-authentication/`)

### Step 2: Activate plan
- Create the `PLAN_DIR` directory if it doesn't exist
- For Claude, run `node $HOME/.claude/scripts/set-active-plan.cjs {PLAN_DIR}` when available.
- For Copilot, do not run Claude-only scripts. Treat `PLAN_DIR` as the active plan for this chat and write files there.

### Step 3: Check existing plans
- Use file search to check if `plans/` has an existing plan matching the feature
- If found, ask user: "Continue existing plan at `{path}` or create new?"
- If user says continue, set `PLAN_DIR` to existing path and run `node $HOME/.claude/scripts/set-active-plan.cjs {PLAN_DIR}`

### Step 4: Scout codebase
- Use the `Explore` agent or an equivalent Copilot custom agent to scout the project:
  - Read `./docs/` for project context (architecture, code standards)
  - Identify relevant existing code files for the feature
  - Report findings back

### Step 5: Delegate to planner agent
- Use the `planner` agent or an equivalent Copilot custom agent:
  - **prompt** must include:
    1. Feature: the exact `the user-provided task` text
    2. Output directory: `PLAN_DIR` (absolute path)
    3. Scout findings from Step 3
    4. External URLs already fetched and summarized. Do not fetch the same URL more than once.
    5. Instruction: "Read ./docs/ for project context. Create plan.md + architecture.md + file-map.md + phase-XX-*.md files in {PLAN_DIR}. Substitute {slug} in naming pattern. Use the Planner agent's Master Execution Plan Template for plan.md. The plan.md must look like a human-reviewable execution plan: Goal, Architecture, Tech Stack, Spec/Context, File Map table, Chunks, Tasks, checkbox steps, concrete file paths, code previews, build-only verification, and Notes for Implementer. Also include architecture.md, file-map.md, and phase files as supporting breakdowns. Do not implement source code."
  - **description**: "Plan {feature-name}"

### Step 6: Verify outputs
- Use file search to confirm `{PLAN_DIR}/plan.md` exists
- Use file search to confirm `{PLAN_DIR}/architecture.md` exists
- Use file search to confirm `{PLAN_DIR}/file-map.md` exists
- Use file search to confirm at least one `{PLAN_DIR}/phase-*.md` exists
- If missing, create the missing file(s) before responding

### Step 7: Final response
- Keep the chat response short
- Include:
  - Plan directory
  - Files created
  - Open questions, if any
  - Next step: `/cook {PLAN_DIR}/plan.md`
