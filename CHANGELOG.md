# Changelog

All notable changes to this project will be documented in this file.

## [3.0.0] - 2026-07-16

### Changed

- Reworked the kit into an iOS-only GitHub Copilot customization repo.
- Moved runtime-facing artifacts to GitHub Copilot native locations:
  - `.github/copilot-instructions.md`
  - `.github/instructions/*.instructions.md`
  - `.github/prompts/*.prompt.md`
  - `.github/agents/*.agent.md`
  - `.github/skills/*/SKILL.md`
- Converted the old command workflow into Copilot prompts: `/brainstorm`, `/plan`, `/cook`, `/fix`, and `/review`.
- Converted iOS agent personas into Copilot custom agents.
- Simplified installer and uninstaller to copy/remove `.github` Copilot customizations.

### Removed

- Android content.
- Claude Code hooks, commands, output styles, and statusline support.
- Codex CLI profiles and Antigravity workflows.
- Legacy docs site and multi-platform installer behavior.

### Added

- Copilot-native test suite for prompts, agents, skills, installer, and repo structure.
