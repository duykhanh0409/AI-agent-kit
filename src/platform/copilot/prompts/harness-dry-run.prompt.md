---
description: Dry-run an agentic workflow through the local harness runtime and summarize artifacts.
tools: ['runCommands', 'read/terminalLastCommand']
---

# Harness Dry Run

Use the local harness runtime if this repo contains `src/harness/cli.cjs`.

Examples:

```bash
node src/harness/cli.cjs dry-run cook "task"
node src/harness/cli.cjs dry-run redteam "/cook"
```

After running, summarize:

- Run directory
- Steps
- Policy decisions
- Report path
- Any residual risk
