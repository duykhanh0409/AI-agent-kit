---
name: "Planning Workflow"
description: "How Copilot should create brainstorm reports, plans, phases, and handoffs."
applyTo: "plans/**/*.md,docs/**/*.md,README.md,.github/**/*.md"
---

# Planning Workflow

- Use `plans/{YYMMDD-HHMM-slug}/` for implementation plans.
- Keep `plan.md` short: feature summary, assumptions, phases, dependencies, risks, and validation.
- Each phase file must declare files to modify/create/delete and exclusive ownership boundaries.
- Use sequential phases when files overlap or APIs are unstable.
- Use parallel phases only when ownership is disjoint and integration points are clear.
- Include success criteria and test expectations for every phase.
- Brainstorm reports belong under `plans/{plan}/reports/` or `plans/reports/` when no plan exists yet.
- Move from brainstorming to planning only after the chosen approach is explicit.
