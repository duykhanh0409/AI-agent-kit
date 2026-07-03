# Harness Runtime

## Purpose

The harness is a lightweight local control plane for dry-running and auditing agentic workflows.

It records:

- Workflow name and input.
- Step sequence.
- Agent role per step.
- Risk class per action.
- Policy decision.
- Event log and summary report.

## Commands

```bash
node src/harness/cli.cjs show cook
node src/harness/cli.cjs dry-run cook "task"
node src/harness/cli.cjs dry-run redteam "/cook"
```

## Risk Classes

| Risk | Default |
|------|---------|
| read | allow |
| write | plan-bound |
| shell | approval-required |
| network | approval-required |
| deploy | approval-required |
| destructive | block |

## Output

Harness artifacts are written to:

```text
.agentic/runs/<timestamp-workflow-slug>/
  run.json
  events.jsonl
  policy-decisions.jsonl
  reports/summary.md
```
