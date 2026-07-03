# Generic Agentic Kit + Red Team Layer

**Status:** Planned  
**Owner:** Codex  
**Created:** 2026-06-12  

## Goal

Evolve this repo from a TPP/mobile-specific Claude/Codex/Antigravity kit into a reusable, company-agnostic agentic engineering kit with an AI red team layer and a harness agent runtime for workflow, tool, context, and multi-agent assurance.

## Scope

- Remove or isolate TruckerPath/TPP-specific assumptions.
- Make mobile support a first-class plugin/domain pack, not the whole product identity.
- Keep Claude Code, Codex, and Antigravity support.
- Add red team skills, commands, agents, rules, and test fixtures.
- Add a harness agent layer that can run workflows, coordinate adapters, persist run state, and produce audit/eval artifacts.
- Prepare the repo for future MCP integration without requiring MCP in this phase.

## Phases

| Phase | Status | Purpose |
|-------|--------|---------|
| [Phase 01](phase-01-inventory-and-target-architecture.md) | Planned | Audit current TPP/mobile coupling and define target architecture |
| [Phase 02](phase-02-generic-kit-rebrand-and-structure.md) | Planned | Rename/restructure repo concepts into a generic agentic kit |
| [Phase 03](phase-03-domain-packs-and-platform-adapters.md) | Planned | Convert iOS/Android content into domain packs and AI tools into adapters |
| [Phase 04](phase-04-red-team-layer-foundation.md) | Completed | Add AI red team taxonomy, policy, skill, and reviewer roles |
| [Phase 05](phase-05-red-team-workflows-and-fixtures.md) | Completed | Add red team commands, test cases, fixtures, and report templates |
| [Phase 06](phase-06-harness-agent-runtime.md) | Partial | Add harness agent runtime, workflow runner, state, logs, and adapter contracts |
| [Phase 07](phase-07-installer-docs-and-validation.md) | Partial | Update installer, docs site, tests, migration guide, and validation |

## Key Decisions

- Preserve existing behavior during migration by adding aliases/compatibility paths first.
- Use neutral naming such as `agentic-engineering-kit`, `domain-packs`, and `platform-adapters`.
- Treat red teaming as an assurance layer, not just a security checklist.
- Treat the harness agent as a lightweight control plane, not a replacement for Claude/Codex/Antigravity.
- Keep red team examples defensive and focused on testing agent/tool boundaries.

## Success Criteria

- A new user at another company can install and use the kit without TPP-specific naming or assumptions.
- iOS/Android still work as domain packs.
- `/redteam`, `/redteam-agent`, `/redteam-prompt`, and `/redteam-mcp` have clear command contracts.
- The harness agent can execute or dry-run a workflow with structured state, logs, policy checks, and report output.
- Red team reports produce actionable findings with severity, evidence, and remediation.
- Existing tests pass, with new structure/command tests added.

## Dependencies

- Decide final package/repo name before implementation.
- Decide whether to keep `tpp-mobile-agentic-kit` as compatibility package name for one release.
- Decide whether MCP support ships in this migration or remains a follow-up.
- Decide whether the first harness runtime targets local CLI only or also exposes MCP tools.

## Implementation Notes

- 2026-07-01: Added `ai-red-team` shared skill, red team references, red team agents, risk policy, red team commands, safe fixtures, and harness dry-run runtime.
- 2026-07-01: Added `agentic-harness` bin alias and `test:harness`; full `npm test` passes.
- 2026-07-02: Added Copilot skill adapter and exporter so the kit can be packaged as a VS Code/Copilot Agent Skill folder.
- 2026-07-03: Made Copilot harness iOS-focused by default. Android remains in source but is not exported to Copilot unless explicitly requested with an Android/all pack.
- Harness v1 is local dry-run only. Real Claude/Codex/Antigravity execution adapters and MCP exposure remain follow-up work.
