# Phase 07: Installer, Docs, and Validation

## Overview

**Priority:** High  
**Status:** Partial  
**Purpose:** Make the generic kit, red team layer, and harness agent installable, documented, and testable.

## Requirements

- Installer supports generic name, domain packs, platform adapters, optional red team layer, and optional harness runtime.
- Docs explain how to use the kit at a new company.
- Migration guide explains old TPP/mobile naming and new generic structure.
- Tests cover installer, structure, commands, skills, hooks, red team fixtures, and harness dry-runs.

## Architecture

Install modes:

```bash
node bin/install.cjs --domain mobile-ios --ai-platform claude -y
node bin/install.cjs --domain mobile-android --ai-platform codex -y
node bin/install.cjs --layer red-team --ai-platform claude -y
node bin/install.cjs --harness -y
node bin/install.cjs --all -y
```

Compatibility modes:

```bash
node bin/install.cjs --platform ios -y
node bin/install.cjs --platform both -y
```

## Related Code Files

- `bin/install.cjs`
- `bin/uninstall.cjs`
- `README.md`
- `MIGRATION.md`
- `docs/how-it-works.md`
- `tests/test-installer.sh`
- `tests/test-structure.sh`
- `tests/test-skills.sh`
- `tests/test-commands.sh`
- `tests/test-harness.sh`
- `site/**`

## Implementation Steps

1. Update installer help, parsing, manifest, and summaries.
2. Add layer installation support for red team content.
3. Add harness installation support and CLI bin alias.
4. Update uninstall behavior for new manifest and old compatibility manifest.
5. Update README quick starts for generic, mobile, red team, and harness use cases.
6. Update docs site to show core, domain packs, platform adapters, assurance layers, and harness runtime.
7. Add tests for generic install config, red team files, and harness dry-runs.
8. Run the full test suite.

## Todo List

- [ ] Update installer.
- [ ] Update uninstaller.
- [x] Add harness CLI bin alias.
- [x] Add Copilot skill export script and test.
- [ ] Update README and docs.
- [ ] Update docs site.
- [x] Update tests.
- [x] Run full validation.

## Success Criteria

- Fresh install works with new generic options.
- Existing mobile options still work.
- Red team layer can be installed independently or with all content.
- Harness runtime can be installed and dry-run locally.
- Full test suite passes.

## Risk Assessment

| Risk | Mitigation |
|------|------------|
| Installer complexity grows too much | Introduce simple config model and shared helper functions |
| Old installs become orphaned | Support reading old manifest path during uninstall/update |
| Docs drift from implementation | Add tests for expected files and commands |
| Harness install implies unsafe automation | Default harness to dry-run and approval-required policies |

## Security Considerations

- Installer should not silently weaken hook/security settings.
- Red team layer should default to review/report mode, not destructive execution.
- Harness should default to local dry-run and explicit approval for side effects.
- Any future MCP config should default to approval-required for side-effect tools.
