# Migration Notes

This branch migrates the old `tpp-mobile-agentic-kit` into `ios-copilot-kit`.

## What Changed

The old repo targeted multiple assistants and mobile platforms:

- Claude Code
- Codex CLI
- Google Antigravity
- iOS
- Android

The new repo targets one setup:

- GitHub Copilot in VS Code
- iOS development only

## Concept Mapping

| Old Concept | New Copilot Concept |
| --- | --- |
| `src/shared/commands/brainstorm.md` | `.github/prompts/brainstorm.prompt.md` |
| `src/shared/commands/plan.md` | `.github/prompts/plan.prompt.md` |
| `src/shared/commands/cook.md` | `.github/prompts/cook.prompt.md` |
| `src/mobile/ios/agents/*.md` | `.github/agents/*.agent.md` |
| `src/mobile/ios/skills/*/SKILL.md` | `.github/skills/*/SKILL.md` |
| `src/shared/rules` and `src/mobile/ios/rules` | `.github/copilot-instructions.md` and `.github/instructions/*.instructions.md` |

## New Workflow

```text
/brainstorm -> /plan -> /cook -> /review
```

Bug fixes use:

```text
/fix -> /review
```

## Installing Into an iOS App

```bash
node bin/install.cjs --target /path/to/YourIOSApp -y
```

The installer copies only GitHub Copilot customization files under `.github`.
