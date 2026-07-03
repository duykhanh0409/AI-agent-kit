# Phase 01: Inventory and Target Architecture

## Overview

**Priority:** High  
**Status:** Planned  
**Purpose:** Find every TPP/mobile-specific assumption and define the generic architecture before editing behavior.

## Key Insights

- The repo is currently useful beyond TPP, but names and docs still anchor it to `tpp-mobile-agentic-kit`.
- iOS/Android content is valuable and should remain, but as domain packs rather than the root identity.
- Claude hooks are the deepest platform integration; Codex and Antigravity are lighter adapters.

## Requirements

- Audit package metadata, docs, installer paths, manifests, README, generated docs site, commands, hooks, and tests.
- Classify each coupling as branding, behavior, path, manifest, platform assumption, or mobile-domain assumption.
- Produce a target architecture that separates core, domains, platforms, security, and docs.

## Architecture

Target structure:

```text
src/
  core/
    commands/
    rules/
    agents/
    skills/
  domains/
    mobile-ios/
    mobile-android/
  security/
    red-team/
  platforms/
    claude/
    codex/
    antigravity/
  shared/
    scripts/
```

Compatibility structure can temporarily map old paths to new paths.

## Related Code Files

- `package.json`
- `README.md`
- `MIGRATION.md`
- `bin/install.cjs`
- `bin/uninstall.cjs`
- `src/shared/**`
- `src/mobile/**`
- `src/platform/**`
- `tests/**`
- `site/**`

## Implementation Steps

1. Search all repo references for `tpp`, `trucker`, `mobile-agentic`, `ios-claudekit`, hard-coded personal paths, and old project names.
2. Build an inventory table grouped by coupling type.
3. Propose final naming and path migration strategy.
4. Identify compatibility aliases needed for one transition release.
5. Document risks before code changes.

## Todo List

- [ ] Create coupling inventory report in `reports/`.
- [ ] Decide final public package name.
- [ ] Decide final manifest path/name.
- [ ] Decide compatibility window.

## Success Criteria

- Every known TPP/mobile-specific assumption is categorized.
- Implementation phases can proceed without broad guessing.
- No code is moved before the target architecture is agreed.

## Risk Assessment

| Risk | Mitigation |
|------|------------|
| Breaking existing Claude/Codex installs | Add compatibility aliases and update mode |
| Renaming too much at once | Separate branding, paths, and behavior into phases |
| Losing mobile value | Preserve iOS/Android as domain packs |

## Security Considerations

- Inventory should include old hard-coded paths that may reveal internal usernames or company context.
- Any generated report must avoid copying secrets or local private config.
