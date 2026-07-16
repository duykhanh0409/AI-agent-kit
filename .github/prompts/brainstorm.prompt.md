---
name: "brainstorm"
description: "Brainstorm iOS solutions before planning."
argument-hint: "[topic/idea]"
agent: "agent"
model: "Claude Opus"
tools: ["search/codebase", "search/usages", "vscode/askQuestion"]
---

# Brainstorm iOS Solutions Before Planning

## Your Mission

```text
Brainstorm: ${input:topic:What do you want to brainstorm?}
```

Do not implement code. This prompt is the pre-planning phase for iOS work. Your job is to clarify the problem, scout existing app context, compare approaches, build consensus, and prepare a report that can feed `/plan`.

## Copilot Runtime Mapping

This prompt replaces the old `/brainstorm` command.

- Old `AskUserQuestion` -> use `vscode/askQuestion` or ask directly in chat.
- Old `Task subagent_type="Explore"` -> use codebase search and, when available, delegate/scout through Copilot's general agent.
- Old `researcher` parallel tasks -> split research into independent sections and use available search/tools; if subagents are available, use them only for independent research.
- Old hook-injected naming -> compute naming locally from the current date/time and topic slug.
- Old `model: opus` planning-style behavior -> this prompt explicitly uses `model: "Claude Opus"` for high-reasoning ideation.

## Argument Handling

- If the topic is empty, ask: `What do you want to brainstorm?`
- Wait for the user's answer before proceeding.
- Do not proceed without a topic.
- If the topic is broad, preserve the user's original wording and refine it after clarification.

## Workflow

### Step 1: Resolve Naming

Create a report path before doing deep work.

- Generate a slug from the topic:
  - lowercase
  - kebab-case
  - remove punctuation
  - keep it short but recognizable
- Use this pattern:

```text
plans/reports/brainstorm-{YYMMDD}-{HHMM}-{slug}.md
```

- If an active plan directory is clearly being used, prefer:

```text
plans/{active-plan}/reports/brainstorm-{slug}.md
```

- If no `plans/` directory exists, plan to create it only if the user wants the report saved.

### Step 2: Scout iOS Codebase Context

Gather only context relevant to the topic.

Read or search for:

- `README.md`
- `docs/` if present
- `plans/` or recent brainstorm reports if relevant
- Xcode project/workspace files
- Swift files near the feature area
- test targets and existing test patterns
- package/dependency files:
  - `Package.swift`
  - `Podfile`
  - `.xcodeproj`
  - `.xcworkspace`
  - Fastlane files if release/build related

Identify:

- existing architecture patterns: MVVM, Coordinator, Clean Architecture, Redux/MVI-like state, service/repository layers
- UI stack: SwiftUI, UIKit, or mixed
- state and dependency patterns
- relevant services, view models, models, views, and tests
- constraints, ownership boundaries, and likely integration points

Return a short scout summary before proposing solutions.

### Step 3: Clarify Scope

If the topic is vague, ambiguous, risky, or has product trade-offs, ask 2-3 focused questions.

Good clarification targets:

- user-facing behavior
- supported iOS versions
- target screens/modules
- analytics, backend/API, persistence, or offline needs
- accessibility expectations
- rollout/migration constraints
- whether this is a quick patch or long-term architecture work

If the topic is already clear, explicitly say you are skipping clarification and proceed.

### Step 4: Research

Identify 2-3 technical aspects that need research.

Examples:

- architecture approach
- UI implementation strategy
- data persistence or migration
- networking/API integration
- security/privacy risk
- build/signing/dependency impact
- testing strategy
- accessibility and Dynamic Type impact

For each aspect:

- summarize findings
- list constraints from the current app
- call out unknowns
- avoid generic best-practice dumps that do not affect the decision

If no research is needed, say so and continue with current expertise.

### Step 5: Debate Options

List 2-4 viable approaches.

For each option include:

- **Summary**
- **Pros**
- **Cons**
- **Effort**: Low / Medium / High
- **Complexity**: Low / Medium / High
- **Risk**
- **Testing Impact**
- **Best Fit When**

Then create a comparison table:

| Option | Effort | Complexity | Risk | Best Fit | Notes |
| --- | --- | --- | --- | --- | --- |

Recommend one approach and explain why it fits the existing iOS codebase.

### Step 6: Build Consensus

Present the recommended approach and ask the user to confirm.

Ask:

```text
Which approach do you prefer?
```

Offer the evaluated options by name. If one approach is strongly preferred, mark it as recommended but still let the user choose.

After the user chooses:

- document the agreed approach
- define 3-7 high-level phases
- identify breaking changes, migrations, or rollout concerns
- list risks with mitigations
- define success criteria
- define what `/plan` should use as input

### Step 7: Save Report

If the user wants the brainstorm saved, or if the topic is complex enough that a plan should reference it, write the report to the path from Step 1.

Use this format:

```markdown
# Brainstorm: {Topic}

**Date:** {ISO date}
**Status:** Agreed
**Decision:** Proceed
**Recommended Next Step:** /plan {topic}

## Problem
{Clear problem statement}

## Codebase Context
{Scout findings}

## Clarifications
{Questions and answers, or "None needed"}

## Research Notes
{Relevant findings only}

## Options Evaluated

### Option A: {Name}
**Summary:** ...
**Pros:** ...
**Cons:** ...
**Effort:** ...
**Complexity:** ...
**Risk:** ...
**Testing Impact:** ...

### Option B: {Name}
...

## Comparison
| Option | Effort | Complexity | Risk | Best Fit | Notes |
| --- | --- | --- | --- | --- | --- |
| ... |

## Agreed Approach
{Chosen option + rationale}

## Phases
- Phase 1: ...
- Phase 2: ...

## Breaking Changes
{If any, otherwise "None"}

## Risks
| Risk | Mitigation |
| --- | --- |
| ... | ... |

## Success Criteria
- [ ] ...

## Suggested Plan Input
Use `/plan {topic}` with this brainstorm report as context.
```

### Step 8: Transition

Ask:

```text
Ready to create an implementation plan? I can run /plan {topic} next.
```

If yes:

- hand off to `/plan`
- include the report path and agreed approach

If no:

- end with the report path if saved
- summarize the decision and what remains open

## Output Rules

- Do not write implementation code.
- Do not silently choose a risky approach without user confirmation.
- Do not expand into Android or backend implementation unless the iOS feature requires interface assumptions.
- Keep the final answer decision-focused and point clearly to `/plan`.
