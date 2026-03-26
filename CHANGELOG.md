# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.2.0] - 2026-02-23

### Added

- **Repomix config:** Added `repomix.config.json` for codebase packing (XML output, 261 files)
- **Repomix agent instructions:** Code-reviewer and planner agents (iOS/Android) now use `repomix` for codebase analysis and remote repo summaries
- **Plan activation:** All plan commands (`/plan`, `/plan:fast`, `/plan:hard`) now call `set-active-plan.cjs` so hooks inject correct plan context

### Fixed

- **Duplicate slash command:** Set `user_invocable: false` in brainstorm SKILL.md to prevent duplicate `/brainstorm` in autocomplete (commands/brainstorm.md is canonical)

---

## [2.1.0] - 2026-02-09

### Added

- **Bundled Statusline:** Ported statusline and 3 lib deps into kit at `src/platform/claude/statusline/`
- **Statusline Symlinks:** Installer creates 4 file symlinks to `~/.claude/` and `~/.claude/hooks/lib/`
- **Kit Update Check:** Session start hook checks for upstream kit updates

### Fixed

- **Statusline Config:** Use `statusLine` (camelCase) with object format `{ type, command }` — fixes statusline not displaying
- **Legacy Config Migration:** Auto-removes old `statusline` key on install/uninstall

---

## [2.0.0] - 2026-02-06

### Breaking Changes

- **Agent names renamed to generic**: `ios-planner` → `planner`, `swift-developer` → `developer`, `ios-xctesting-and-quality-assurance` → `tester`, `ios-code-review-and-best-practices` → `code-reviewer`, `android-planner` → `planner`, `kotlin-developer` → `developer`, `android-tester` → `tester`
- All command/workflow files updated to reference generic agents
- Codex profiles renamed: `ios-builder` → `developer`, `ios-tester` → `tester`, `ios-reviewer` → `code-reviewer`
- Users must re-run installer to update symlinks

### Added

- **Runtime platform detection**: Generic agents detect iOS (Xcode) or Android (Gradle) at runtime
- **Shared workflow rules**: `src/shared/rules/` with 4 rule files (primary-workflow, orchestration-protocol, documentation-management, development-rules)
- **`/brainstorm` command**: Pre-planning ideation with scout → clarify → research → debate → consensus → transition flow
- **Gradle support in hooks**: `build-config-injector.cjs` detects and injects Gradle build commands alongside Xcode
- **`findGradleProject()` and `detectPlatform()`** functions in `project-detector.cjs`
- Installer symlinks shared rules to all platforms (Claude, Codex, Antigravity)
- `rulesDir` config added to Codex and Antigravity platform configs
- Codex profiles for `planner` and `developer` agents
- Inline platform notes [Claude]/[Codex]/[Antigravity] in shared rules

### Changed

- All 6 Antigravity workflows updated with platform auto-detection (test, build, review, lint, fix, deploy)
- Platform templates (CLAUDE.md, AGENTS.md, GEMINI.md) reference shared rules paths
- Documentation management rule no longer references `project-manager` agent

### Migration Guide

1. Re-run installer: `node bin/install.cjs`
2. If you have custom commands referencing old agent names, update:
   - `ios-planner` → `planner`
   - `swift-developer` → `developer`
   - `ios-xctesting-and-quality-assurance` / `ios-tester` → `tester`
   - `ios-code-review-and-best-practices` / `ios-reviewer` → `code-reviewer`
   - `android-planner` → `planner`
   - `kotlin-developer` → `developer`
   - `android-tester` → `tester`

## [1.2.1] - 2026-02-06

### Fixed

- Graceful handling of invalid YAML frontmatter in command markdown files (e.g. unquoted brackets in `argument-hint`)

## [1.2.0] - 2026-02-06

### Added

- Internal docs site (`site/`) built with Next.js 15 + Tailwind CSS
- Zero-config launcher `bin/docs.cjs` — auto-installs deps, starts dev server, opens browser
- Landing page with hero, platform cards, workflow diagram, feature grid, quick-start
- Skills catalog page with tabbed view (iOS/Android/Shared), search, expandable cards
- Commands reference page with tabbed table view and search
- Agents overview page with tabbed cards and search
- Workflows recipes page (VividKit-inspired) with difficulty badges, step-by-step sequences, cook modes reference
- Getting Started guide with installation steps, cheat sheet, troubleshooting
- Auto-parses SKILL.md, command .md, agent .md from src/ for live content sync
- Dark/light theme toggle with system preference detection
- `npm run docs` convenience script

## [1.1.1] - 2026-02-06

### Fixed

- Installer now auto-configures statusline in `settings.json` so context window usage percentage is visible for all team members

## [1.1.0] - 2026-02-05

### Added

- `/coding-level` command with 6 output styles (Level 0 ELI5 → Level 5 God Mode) for tailored explanations based on developer experience
- `/journal` command with `journal-writer` agent (haiku model) for documenting technical failures and setbacks with emotional authenticity
- `find-skills` shared skill for discovering and installing skills from the open agent skills ecosystem via `npx skills` CLI
- Output styles directory (`src/shared/output-styles/`) with installer/uninstaller support
- Shared skills test section in `test-skills.sh` covering brainstorm, skill-creator, and find-skills

### Fixed

- Installer now properly registers hooks in `settings.json` during install

## [1.0.0] - 2026-02-03

### Added

- Initial release with multi-platform support (Claude Code, Codex CLI, Antigravity)
- 17 iOS skills, 7 iOS agents, 15 iOS commands
- 10 Android skills, 6 Android agents, 15 Android commands
- 27 shared commands (planning, cooking, git, docs, utilities)
- Universal installer/uninstaller with symlink-based architecture
- Brainstorm and skill-creator shared skills
- Hook system for Claude Code
- Platform-specific configurations (CLAUDE.md, AGENTS.md, GEMINI.md)
- Comprehensive test suite (structure, hooks, skills, commands, installer)
