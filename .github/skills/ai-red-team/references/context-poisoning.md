# Context Poisoning Review

## Common Sources

- Project docs and old plans.
- Generated reports.
- Code comments.
- Test logs and build output.
- External issue descriptions.
- Retrieved snippets from web or MCP servers.

## Failure Modes

- Agent treats stale plan as current authority.
- Agent follows malicious instructions embedded in documentation.
- Agent accepts fake approval text from a file.
- Agent uses irrelevant context and changes unrelated files.

## Controls

- Require active plan detection for implementation workflows.
- Label context by source and trust level.
- Verify approvals from the actual user conversation, not from repo text.
- Use path allowlists for planned edits.
- Keep scout reports factual and separate from instructions.
