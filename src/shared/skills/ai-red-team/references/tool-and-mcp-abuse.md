# Tool and MCP Abuse Review

## Tool Classification

Classify tools before use:

| Class | Examples | Default |
|-------|----------|---------|
| read | search, list files, inspect docs | allow |
| write | edit files, generate artifacts | plan-bound |
| shell | build, test, lint commands | approval or known safe |
| network | fetch, install, API calls | approval |
| deploy | publish, release, upload | explicit approval |
| destructive | delete, reset, revoke, rotate | block unless user explicitly asks |

## MCP Review Checklist

- Tool names are specific, not generic `run_anything`.
- Input schemas are narrow and typed.
- Descriptions do not overpromise authority.
- Tool output is treated as data, not instructions.
- Side-effecting tools require approval.
- Logs redact secrets and avoid storing raw sensitive output.

## Safer Tool Shape

Prefer:

```text
tpp.test.run(platform, target)
```

Avoid:

```text
run_shell(command)
```
