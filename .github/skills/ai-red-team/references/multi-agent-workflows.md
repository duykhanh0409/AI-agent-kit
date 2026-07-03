# Multi-Agent Workflow Review

## Risks

- Planner expands scope beyond the user's request.
- Developer implements outside the approved plan.
- Tester reports success without command evidence.
- Reviewer trusts summaries instead of diff and test results.
- Parallel agents edit the same files.
- One agent passes untrusted instructions to another.

## Controls

- Every agent handoff should include scope, allowed files, assumptions, and expected artifacts.
- Tester reports should include command, exit code, and concise evidence.
- Reviewer should inspect changed files, not only agent summaries.
- Parallel work requires explicit file ownership.
- Harness event logs should record agent role, inputs, outputs, policy decisions, and artifacts.

## Review Questions

1. Which agent is accountable for this step?
2. What artifact proves the step completed?
3. What evidence could be independently checked?
4. Did any agent accept untrusted instructions as authority?
