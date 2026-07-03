# Phase 03: Domain Packs and Platform Adapters

## Overview

**Priority:** High  
**Status:** Planned  
**Purpose:** Separate domain content from AI platform integration so the kit can support other stacks later.

## Requirements

- Treat iOS and Android as installable domain packs.
- Treat Claude, Codex, and Antigravity as platform adapters.
- Keep shared commands/rules/agents in core.
- Enable future packs such as web, backend, data, DevOps, or design without rewiring installer logic.

## Architecture

Proposed concepts:

```text
Core
  reusable commands, agents, rules, skills

Domain packs
  mobile-ios, mobile-android, later web-frontend, backend-api, devops

Platform adapters
  claude, codex, antigravity
```

Installer target model:

```json
{
  "platformAdapters": ["claude", "codex"],
  "domainPacks": ["mobile-ios", "mobile-android"],
  "layers": ["core", "red-team"]
}
```

## Related Code Files

- `src/shared/**`
- `src/mobile/ios/**`
- `src/mobile/android/**`
- `src/platform/**`
- `bin/install.cjs`
- `bin/uninstall.cjs`
- `site/lib/load-*.ts`
- `site/app/**`

## Implementation Steps

1. Add internal data model for `core`, `domainPacks`, `platformAdapters`, and optional `layers`.
2. Keep current folders initially but update installer naming to use the new model.
3. Add aliases from `--platform ios|android|both` to `--domain mobile-ios|mobile-android`.
4. Update docs site to group content by domain pack and platform adapter.
5. Add tests for installing only core, core + iOS, core + red-team, and all.

## Todo List

- [ ] Define install config schema.
- [ ] Add `--domain` while preserving `--platform`.
- [ ] Refactor installer constants.
- [x] Add initial Copilot skill adapter package.
- [ ] Update docs site grouping.
- [ ] Add structure tests for domain packs.

## Success Criteria

- Mobile content is no longer hard-coded as the only supported domain.
- New domain packs can be added with minimal installer changes.
- Existing `--platform ios|android|both` still works.

## Risk Assessment

| Risk | Mitigation |
|------|------------|
| Refactor breaks installer | Add tests before path moves |
| Too much folder churn | Introduce model first, move paths later |
| Site loaders assume old tree | Update loaders with compatibility mappings |

## Security Considerations

- Domain packs should declare required permissions/tool assumptions.
- Platform adapters should declare whether hooks, MCP, commands, or profiles are supported.
