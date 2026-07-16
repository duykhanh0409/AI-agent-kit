---
name: "Planning Workflow"
description: "How Copilot should create brainstorm reports, plans, phases, and handoffs."
applyTo: "plans/**/*.md,docs/**/*.md,README.md,.github/**/*.md"
---

# Planning Workflow

- Use `plans/{YYMMDD-HHMM-slug}/` for implementation plans.
- Keep `plan.md` short: feature summary, assumptions, phases, dependencies, risks, and validation.
- Each phase file must declare files to modify/create/delete and exclusive ownership boundaries.
- Every plan must identify the target app conventions that were read: architecture docs, ADRs, API specs, design specs, existing feature patterns, and PR requirements when available.
- For company iOS apps, explicitly validate Clean MVVM + Router + DI Container boundaries before approving a plan.
- If implementation would require a new dependency, signing/provisioning change, auth-flow change, Firebase config change, CI/release change, or global project-file change, mark it as requiring explicit human approval.
- Use sequential phases when files overlap or APIs are unstable.
- Use parallel phases only when ownership is disjoint and integration points are clear.
- Include success criteria and test expectations for every phase.
- Brainstorm reports belong under `plans/{plan}/reports/` or `plans/reports/` when no plan exists yet.
- Move from brainstorming to planning only after the chosen approach is explicit.
