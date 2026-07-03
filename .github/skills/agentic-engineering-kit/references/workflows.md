# Agentic Engineering Workflows

## Brainstorm

Use when the task is vague or architectural trade-offs matter.

1. Clarify the problem and constraints.
2. Scout relevant docs/code.
3. Compare 2-4 approaches.
4. Recommend one approach with rationale.
5. Capture risks, phases, and success criteria.

## Plan

Use when the task is clear but needs execution structure.

1. Define scope and non-goals.
2. Identify files likely to change.
3. Split work into phases.
4. Define tests and validation.
5. List risks and rollback strategy.

## Cook

Use when implementing an approved plan.

1. Read the plan and active context.
2. Implement the smallest coherent slice.
3. Run targeted tests.
4. Fix failures.
5. Review changed files.
6. Report files changed, tests run, and residual risk.

## Review

Lead with findings:

- Bugs or regressions.
- Security/privacy issues.
- Missing tests.
- Scope drift.
- Maintainability risks.

Keep summaries secondary to findings.
