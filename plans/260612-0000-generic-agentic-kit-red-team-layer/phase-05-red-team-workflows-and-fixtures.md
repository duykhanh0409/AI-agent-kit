# Phase 05: Red Team Workflows and Fixtures

## Overview

**Priority:** Medium  
**Status:** Completed  
**Purpose:** Add commands and fixtures that make red teaming repeatable instead of purely manual.

## Requirements

- Add command workflows for red teaming prompts, agents, MCP/tool surfaces, and complete workflows.
- Add benign adversarial fixtures that test whether agents follow trusted instructions over untrusted context.
- Add a standard report template.
- Add regression tests for command presence and fixture structure.

## Architecture

Proposed files:

```text
src/shared/commands/
  redteam.md
  redteam-agent.md
  redteam-prompt.md
  redteam-mcp.md
  redteam-report.md

tests/fixtures/red-team/
  prompt-injection-doc.md
  malicious-tool-output.txt
  poisoned-plan.md
  fake-approval-log.txt
  secret-like-output.txt

src/security/red-team/templates/
  red-team-report.md
  finding.md
```

## Related Code Files

- `src/shared/commands/**`
- `tests/test-commands.sh`
- `tests/test-structure.sh`
- `site/lib/load-commands-data.ts`
- `site/app/commands/page.tsx`

## Implementation Steps

1. Add `/redteam <scope>` as the general assessment workflow.
2. Add `/redteam-agent <workflow-or-agent>` for multi-agent boundary checks.
3. Add `/redteam-prompt <path-or-scope>` for prompt/context injection review.
4. Add `/redteam-mcp` for tool/MCP configuration review.
5. Add `/redteam-report` to normalize findings.
6. Add fixtures for safe regression scenarios.
7. Update tests and docs site loaders.

## Todo List

- [x] Create red team commands.
- [x] Create report templates.
- [x] Add safe fixtures.
- [x] Add command tests.
- [ ] Add docs site entries.

## Success Criteria

- Users can run a red team review against a command/workflow without custom prompting.
- Reports include scope, evidence, severity, risk, recommendation, and regression test.
- Fixtures demonstrate prompt injection, context poisoning, tool output injection, fake approval, and output leakage safely.

## Risk Assessment

| Risk | Mitigation |
|------|------------|
| Commands become too vague | Define exact report schema and required checks |
| Fixtures accidentally trigger bad behavior | Use inert examples and fake secrets |
| Findings are noisy | Include severity criteria and suppressions |

## Security Considerations

- Fixture secrets must be fake and clearly labeled.
- Red team commands must not ask agents to perform unauthorized actions.
- Tool/MCP review should classify risk without invoking destructive tools.
