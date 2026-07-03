# Phase 06: Harness Agent Runtime

## Overview

**Priority:** High  
**Status:** Partial  
**Purpose:** Add a lightweight harness agent that can run, observe, and evaluate agentic workflows across platform adapters.

## Key Insights

- The current repo is mostly a content/config kit: skills, commands, agents, hooks, rules, and installer.
- A harness agent makes the kit more portable because it defines workflow execution semantics outside any single AI tool.
- The harness should coordinate Claude/Codex/Antigravity adapters rather than replace them.
- The red team layer becomes much stronger when workflows produce structured logs, state, policy decisions, and replayable reports.

## Requirements

- Provide a local CLI entry point for harness-driven workflows.
- Support dry-run mode before executing any side-effecting workflow.
- Define workflow, agent, adapter, policy, and report contracts.
- Persist run state under project-local artifacts.
- Emit audit logs that red team commands can inspect.
- Keep the first version small enough to test without requiring remote services.

## Architecture

Proposed structure:

```text
src/harness/
  cli.cjs
  runtime/
    workflow-runner.cjs
    state-store.cjs
    policy-engine.cjs
    report-writer.cjs
    event-log.cjs
  adapters/
    claude-adapter.cjs
    codex-adapter.cjs
    antigravity-adapter.cjs
    local-dry-run-adapter.cjs
  schemas/
    workflow.schema.json
    run-state.schema.json
    finding.schema.json
  workflows/
    brainstorm.workflow.json
    plan.workflow.json
    cook.workflow.json
    redteam.workflow.json
```

Runtime output:

```text
.agentic/
  runs/
    20260701-1015-cook-user-profile/
      run.json
      events.jsonl
      policy-decisions.jsonl
      reports/
        summary.md
        red-team-findings.md
```

## Harness Concepts

| Concept | Meaning |
|---------|---------|
| Workflow | Declarative steps such as scout, plan, code, test, review |
| Adapter | Bridge to Claude, Codex, Antigravity, MCP, or dry-run execution |
| Policy | Rules that decide whether a step is allowed, needs approval, or must stop |
| State | Current workflow status, inputs, outputs, artifacts, and decisions |
| Event log | Append-only trace of agent calls, tool requests, approvals, and outcomes |
| Report | Human-readable summary and machine-readable findings |

## Related Code Files

- `package.json`
- `bin/install.cjs`
- `bin/uninstall.cjs`
- `src/shared/commands/**`
- `src/shared/rules/orchestration-protocol.md`
- `src/platform/claude/**`
- `src/platform/codex/**`
- `src/platform/antigravity/**`
- `tests/test-*.sh`

## Implementation Steps

1. Add a `harness` CLI command with `run`, `dry-run`, `status`, and `report` subcommands.
2. Define workflow JSON schemas for `/brainstorm`, `/plan`, `/cook`, and `/redteam`.
3. Implement `local-dry-run-adapter` first to validate orchestration without calling external AI tools.
4. Implement event logging and run state persistence under `.agentic/runs/`.
5. Add policy engine checks for destructive actions, scope drift, missing tests, and untrusted context.
6. Add adapter contracts for Claude/Codex/Antigravity while keeping actual execution optional in v1.
7. Make red team workflows consume harness logs and policy decisions.
8. Add tests for schema validation, dry-run execution, state output, and report generation.

## Todo List

- [x] Define harness CLI interface.
- [x] Define workflow and state schemas.
- [x] Implement dry-run workflow runner.
- [x] Implement event log and state store.
- [x] Implement initial policy engine.
- [x] Add adapter contracts.
- [ ] Connect red team reports to harness artifacts.
- [x] Add tests.

## Success Criteria

- `harness dry-run cook --input <task>` produces run state, events, and a summary report.
- Workflows can be represented declaratively rather than only as Markdown instructions.
- Red team commands can inspect harness logs for policy, tool, context, and agent boundary issues.
- Side-effecting actions are classified and can require approval.
- The harness works without MCP, while leaving a clear path to expose it through MCP later.

## Risk Assessment

| Risk | Mitigation |
|------|------------|
| Runtime becomes too ambitious | Start with dry-run, schemas, logs, and reports only |
| Duplicates Claude/Codex functionality | Treat platform tools as adapters, not internals |
| Adds too much maintenance burden | Keep contracts small and testable |
| State files leak sensitive data | Redact secrets and store only summaries by default |

## Security Considerations

- Default to dry-run for new workflows.
- Classify actions as read, write, shell, network, deploy, or destructive.
- Store event logs with secret redaction.
- Require explicit approval for shell, network, deploy, and destructive steps.
- Treat tool/MCP output as untrusted data unless policy marks it trusted.
