# Phase 04: Red Team Layer Foundation

## Overview

**Priority:** High  
**Status:** Completed  
**Purpose:** Add the core AI red team taxonomy, rules, skills, and specialist agents.

## Key Insights

- AI red teaming is broader than app security; it covers prompt, context, tools, MCP, agent delegation, output leakage, and autonomy boundaries.
- The layer should be defensive, assurance-focused, and usable during planning, coding, testing, and review.

## Requirements

- Add a reusable red team skill with progressive references.
- Add policy/rules for agentic security.
- Add dedicated red team agents.
- Cover at least OWASP LLM-style risks, tool/MCP misuse, context poisoning, multi-agent drift, and data leakage.

## Architecture

Proposed files:

```text
src/security/red-team/
  skills/ai-red-team/SKILL.md
  skills/ai-red-team/references/
    threat-modeling.md
    prompt-injection.md
    context-poisoning.md
    tool-and-mcp-abuse.md
    multi-agent-workflows.md
    output-leakage.md
  agents/ai-red-teamer.md
  agents/ai-safety-reviewer.md
  rules/agentic-risk-policy.md
```

If Phase 03 has not moved folders yet, place these under `src/shared/` first and migrate later.

## Related Code Files

- `src/shared/skills/**`
- `src/shared/agents/**`
- `src/shared/rules/**`
- `src/platform/claude/CLAUDE.md`
- `src/platform/codex/AGENTS.md`
- `src/platform/antigravity/GEMINI.md`
- `tests/test-skills.sh`

## Implementation Steps

1. Create `ai-red-team` skill with concise activation guidance.
2. Add references for each attack/risk category.
3. Add `ai-red-teamer` agent focused on adversarial assessment.
4. Add `ai-safety-reviewer` agent focused on mitigation verification.
5. Add `agentic-risk-policy.md` with tool, context, approval, and output rules.
6. Update platform instruction files to mention the red team layer.

## Todo List

- [x] Create red team skill.
- [x] Create red team references.
- [x] Create red team agents.
- [x] Create risk policy rule.
- [x] Add tests for skill metadata.

## Success Criteria

- Agents can load one skill and understand the red team taxonomy.
- Reviewer agents can classify findings consistently.
- The policy gives clear guidance for risky tool or context situations.

## Risk Assessment

| Risk | Mitigation |
|------|------------|
| Red team content becomes a jailbreak cookbook | Keep examples defensive and abstract where needed |
| Too much theory, not actionable | Include checklists and report schemas |
| Conflicting with existing security hooks | Make policy additive and reference existing hooks |

## Security Considerations

- Do not include instructions for credential theft, evasion, persistence, or exploit execution.
- Keep all examples focused on authorized testing of the agentic kit.
