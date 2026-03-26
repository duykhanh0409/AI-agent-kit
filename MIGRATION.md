# Migration Guide: ios-claudekit → tpp-mobile-agentic-kit

This guide helps you migrate from `ios-claudekit` to the new `tpp-mobile-agentic-kit`.

## Quick Migration

```bash
# 1. Uninstall ios-claudekit
npm uninstall -g ios-claudekit

# 2. Install tpp-mobile-agentic-kit
npm install -g tpp-mobile-agentic-kit

# 3. Run installer (iOS only, to match previous behavior)
tpp-mobile-agentic-kit-install --platform ios -y
```

## What's Changed

### Package Name
- **Before**: `ios-claudekit`
- **After**: `tpp-mobile-agentic-kit`

### Binary Commands
| Before | After |
|--------|-------|
| `ios-claudekit-install` | `tpp-mobile-agentic-kit-install` |
| `ios-claudekit-uninstall` | `tpp-mobile-agentic-kit-uninstall` |

### Manifest Location
- **Before**: `~/.ios-kit.json`
- **After**: `~/.tpp-mobile-agentic-kit.json`

The old manifest is not automatically migrated. The new installer will create a fresh manifest.

### Directory Structure
| Before | After |
|--------|-------|
| `skills/` | `src/mobile/ios/skills/` |
| `agents/` | `src/mobile/ios/agents/` |
| `commands/` | Merged: `src/shared/commands/` + `src/mobile/ios/commands/` |
| `rules/` | `src/mobile/ios/rules/` |
| `workflows/` | `src/mobile/ios/workflows/` |
| `hooks/` | `src/platform/claude/hooks/` |

### Skill Paths (Claude Code)
Skills are installed to the same location (`~/.claude/skills/`), so existing skill references continue to work.

### Claude Settings
The installer updates `~/.claude/settings.json` to include hook paths. If you had custom hook configurations, they are preserved - only missing hooks are added.

## Breaking Changes

### 1. Removed: Flat Structure
The kit now uses a hierarchical structure separating shared, platform, and mobile content. This is internal - symlinks still point to the same destinations.

### 2. New: Mobile Platform Selection
The installer now requires specifying which mobile platform(s) to install:

```bash
# iOS only (matches old ios-claudekit behavior)
tpp-mobile-agentic-kit-install --platform ios

# Android only (new)
tpp-mobile-agentic-kit-install --platform android

# Both platforms (default)
tpp-mobile-agentic-kit-install --platform both
```

### 3. New: AI Platform Selection
If you have multiple AI coding assistants, specify which one to configure:

```bash
# Claude Code (default if detected)
tpp-mobile-agentic-kit-install --ai-platform claude

# Codex CLI
tpp-mobile-agentic-kit-install --ai-platform codex

# Google Antigravity
tpp-mobile-agentic-kit-install --ai-platform antigravity

# All platforms
tpp-mobile-agentic-kit-install --all
```

## New Features

### Android Support
Full Android development support with:
- 10 Android-specific skills
- 6 Android agents
- 15 Android commands
- Kotlin/Gradle/Compose patterns

### Multi-AI-Platform Support
Works with Claude Code, Codex CLI, and Google Antigravity:
- Platform-specific instruction files (CLAUDE.md, AGENTS.md, GEMINI.md)
- Unified skill symlinks across platforms
- Platform-specific workflows (Antigravity)

### Shared Commands
27 commands now shared across iOS and Android:
- `/cook`, `/plan`, `/code` - Implementation workflows
- `/git-cm`, `/git-cp`, `/git-pr` - Git operations
- `/docs-*` - Documentation management
- `/scout`, `/debug`, `/ask` - Utilities

## Troubleshooting

### Old Symlinks Still Present
If you see duplicate skills or commands after migration:

```bash
# Remove old ios-claudekit symlinks manually
rm -rf ~/.claude/skills/xcode-build
rm -rf ~/.claude/skills/ios-*
# ... etc

# Or do a clean install
tpp-mobile-agentic-kit-uninstall -y
tpp-mobile-agentic-kit-install --platform ios -y
```

### Manifest Not Found
If the uninstaller reports "no manifest found", the kit will scan for and remove any recognized symlinks:

```bash
tpp-mobile-agentic-kit-uninstall -y
```

### Hooks Not Working
Verify hooks are registered in `~/.claude/settings.json`:

```json
{
  "hooks": {
    "PreToolUse": [...],
    "PostToolUse": [...],
    "Notification": [...]
  }
}
```

If missing, re-run the installer:

```bash
tpp-mobile-agentic-kit-install --ai-platform claude -y
```

## Rollback

To rollback to ios-claudekit:

```bash
# 1. Uninstall tpp-mobile-agentic-kit
tpp-mobile-agentic-kit-uninstall -y

# 2. Install ios-claudekit
npm install -g ios-claudekit
ios-claudekit-install
```

Note: ios-claudekit does not receive updates. We recommend staying on tpp-mobile-agentic-kit.

## Questions?

Open an issue at: https://github.com/truckerpath/tpp-mobile-agentic-kit/issues
