# Phase 02: Generic Kit Rebrand and Structure

## Overview

**Priority:** High  
**Status:** Planned  
**Purpose:** Make the repo company-agnostic at the identity, docs, manifest, and install UX layers.

## Requirements

- Replace public-facing TPP-specific naming with generic naming.
- Keep old commands/package paths working where feasible during migration.
- Update README and docs to describe a reusable agentic engineering kit.
- Clarify that mobile is the default included domain pack, not the entire product.

## Architecture

Recommended naming:

```text
agentic-engineering-kit
├── core capabilities
├── domain packs
├── platform adapters
└── assurance layers
```

Candidate package names:

- `agentic-engineering-kit`
- `portable-agentic-kit`
- `dev-agentic-kit`
- `agentic-workflow-kit`

Preferred: `agentic-engineering-kit`, because it names the intent without tying to one company or stack.

## Related Code Files

- `package.json`
- `README.md`
- `docs/how-it-works.md`
- `docs/how-it-works.html`
- `MIGRATION.md`
- `bin/install.cjs`
- `bin/uninstall.cjs`
- `tests/test-installer.sh`
- `tests/test-structure.sh`

## Implementation Steps

1. Update package metadata, README language, and docs from TPP/mobile-first to generic-first.
2. Rename manifest concept from `.tpp-mobile-agentic-kit.json` to a generic manifest.
3. Add migration support that reads the old manifest and writes the new one.
4. Update CLI bin names or add aliases.
5. Update tests to verify generic naming and compatibility.

## Todo List

- [ ] Choose final name.
- [ ] Update public docs.
- [ ] Add old-to-new manifest migration.
- [ ] Add compatibility bin aliases if package name changes.
- [ ] Update test assertions.

## Success Criteria

- A new company can read the README without seeing TPP as the assumed owner/project.
- Existing users can update without losing installed config.
- Tests cover both new naming and old manifest migration.

## Risk Assessment

| Risk | Mitigation |
|------|------------|
| Name churn creates confusion | Add explicit `MIGRATION.md` section |
| Existing global commands break | Keep alias binaries for one release |
| Docs site still shows old identity | Update site data loaders and UI copy |

## Security Considerations

- Remove company-specific names from generated files where not required.
- Do not delete old manifests automatically; migrate and leave backup.
