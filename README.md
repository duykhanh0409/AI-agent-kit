# tpp-mobile-agentic-kit

Universal mobile development kit for AI coding assistants. Supercharges your iOS and Android development with expert skills, intelligent agents, and automated workflows.

## Supported Platforms

### AI Platforms
| Platform | Status | Notes |
|----------|--------|-------|
| [Claude Code](https://claude.ai/code) | Full Support | Skills, commands, hooks, agents |
| [Codex CLI](https://github.com/openai/codex) | Full Support | Skills via profiles, workflows |
| [Google Antigravity](https://cloud.google.com/antigravity) | Full Support | Skills, workflows, auto-execute |

### Mobile Platforms
| Platform | Skills | Agents | Commands |
|----------|--------|--------|----------|
| iOS Native | 17 | 7 | 15 |
| Android Native | 10 | 6 | 15 |
| Shared | - | - | 30 |

## Installation

```bash
# 1. Clone the repository
git clone https://git.truckerpath.com/Leo.Nguyen/tpp-mobile-agentic-kit.git
cd tpp-mobile-agentic-kit

# 2. Run installer
node bin/install.cjs

# Or with flags (non-interactive)
node bin/install.cjs --ai-platform claude --platform both -y
```

### Installation Options

| Flag | Description | Default |
|------|-------------|---------|
| `--ai-platform` | Target AI platform: `claude`, `codex`, `antigravity`, or `all` | Auto-detect |
| `--platform` | Mobile platform: `ios`, `android`, or `both` | `both` |
| `-y` | Skip confirmation prompts | `false` |
| `--all` | Install for all AI platforms | `false` |

### Examples

```bash
# iOS only, Claude Code
tpp-mobile-agentic-kit-install --ai-platform claude --platform ios -y

# Android only, Codex CLI
tpp-mobile-agentic-kit-install --ai-platform codex --platform android -y

# Both platforms, all AI platforms
tpp-mobile-agentic-kit-install --all --platform both -y
```

## Documentation

Complete documentation available in `./docs/`:
- **copilot-usage.md** - VS Code/Copilot commands, agents, skills, hooks, and recommended iOS workflows
- **project-overview-pdr.md** - Product requirements and architecture
- **project-roadmap.md** - Release roadmap and milestones
- **deployment-guide.md** - Installation, configuration, troubleshooting
- **design-guidelines.md** - Patterns for skills, commands, agents, hooks
- **codebase-summary.md** - Complete project structure
- **system-architecture.md** - System design and interactions
- **code-standards.md** - Development standards
- **project-changelog.md** - Release notes and migration guides

### Visual Docs Site

For a visual, browsable overview of skills, commands, agents, and workflows:

```bash
# Start local docs site (auto-installs deps, opens browser)
npm run docs
# Or: node bin/docs.cjs [--port 3000]

# Stop the server when done
# Press Ctrl+C in the terminal running the server
```

## Quick Start Workflow

### Step 0: Initialize Documentation (Required First Step)

```
/docs-init             → Analyze codebase and create/update documentation
```

**Always run this first** when starting work on any project (new or existing).

### Typical Development Flow

**From vague idea to shipped code:**

```
/brainstorm <idea>     → Debate solutions, evaluate trade-offs
    ↓ (auto-prompts to create plan)
/plan <task>           → Create detailed implementation plan
    ↓
/cook <plan-path>      → Execute: code → test → fix → review (automated)
    ↓
/git-cm                → Commit with conventional message
    ↓
/git-pr                → Create pull request
```

**When you already know what to build:**

```
/plan <task>           → Create implementation plan
    ↓
/cook <plan-path>      → Execute plan
    ↓
/git-cm && /git-pr     → Commit and PR
```

### What `/cook` Does

`/cook` orchestrates the full implementation cycle:

```
┌─────────────────────────────────────────────────────┐
│                    /cook <plan>                     │
├─────────────────────────────────────────────────────┤
│  1. /code      → Implement following the plan      │
│  2. /test      → Run tests (XCTest/JUnit)          │
│  3. /fix       → Auto-fix failures (loop if needed)│
│  4. /review    → Code review before completion     │
└─────────────────────────────────────────────────────┘
```

### What `/brainstorm` Does

`/brainstorm` is your pre-planning phase when you're unsure about approach:

```
┌─────────────────────────────────────────────────────┐
│               /brainstorm <idea>                    │
├─────────────────────────────────────────────────────┤
│  1. Scout     → Analyze codebase & existing docs   │
│  2. Research  → Consult agents, web search         │
│  3. Debate    → Evaluate 2-3 approaches            │
│  4. Consensus → Align on best solution             │
│  5. Document  → Write summary report               │
│  6. Transition→ "Create plan?" → /plan             │
└─────────────────────────────────────────────────────┘
```

### Bug Fix Flow

```
/debug <issue>         → Analyze and diagnose the bug
    ↓
/fix <issue>           → Fix (variants: /fix-fast, /fix-hard, /fix-ci)
    ↓
/test                  → Verify fix
    ↓
/git-cm                → Commit the fix
```

### When to Use Each Entry Point

| Starting Point | Use When |
|---------------|----------|
| `/brainstorm` | Vague idea, unsure about approach, need to debate trade-offs |
| `/plan` | Clear task, know what to build, need implementation plan |
| `/cook` | Already have a plan file, ready to execute |
| `/fix` | Bug reported, need quick fix |
| `/debug` | Complex issue, need investigation first |

### Getting Help

```bash
# In Claude Code, type:
/ios-ck-help                    # Show all iOS skills, commands, agents
/android-help                   # Show Android help

# Search for specific topic:
/ios-ck-help test               # Find test-related commands
/ios-ck-help build              # Find build-related commands

# Or use the CLI directly:
python3 src/shared/scripts/ios-ck-interactive-help-parser-for-skills-commands-agents.py
python3 src/shared/scripts/ios-ck-interactive-help-parser-for-skills-commands-agents.py --ios
python3 src/shared/scripts/ios-ck-interactive-help-parser-for-skills-commands-agents.py --android build
```

### Command Variants

Many commands have variants for different scenarios:

| Base | Variants | Use Case |
|------|----------|----------|
| `/fix` | `/fix-fast`, `/fix-hard`, `/fix-parallel`, `/fix-ui`, `/fix-ci` | Different complexity levels |
| `/plan` | `/plan-fast`, `/plan-hard`, `/plan-validate` | Different detail levels |
| `/cook` | `/cook-auto`, `/cook-auto-fast`, `/cook-auto-parallel` | Automation levels |
| `/code` | `/code-auto`, `/code-parallel`, `/code-no-test` | Different modes |

### Workflow Diagram

```
                        ┌─────────────────────────────────────┐
                        │         IDEATION PHASE              │
                        │  /brainstorm → debate → consensus   │
                        └──────────────────┬──────────────────┘
                                           ▼
┌─────────────────────────────────────────────────────────────┐
│                      PLANNING PHASE                         │
│  /plan (or /plan-fast, /plan-hard) → ./plans/{plan-dir}/   │
└──────────────────────────────┬──────────────────────────────┘
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                     EXECUTION PHASE                         │
│  /cook <plan> → code → test → fix (loop) → review          │
└──────────────────────────────┬──────────────────────────────┘
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                      DELIVERY PHASE                         │
│  /git-cm → /git-pr → merge                                  │
└─────────────────────────────────────────────────────────────┘
```

## iOS Skills (17)

| Skill | Description |
|-------|-------------|
| `xcode-build` | Xcode project management, build configurations, schemes |
| `ios-architecture` | MVVM, Clean Architecture, modular design patterns |
| `ios-testing` | XCTest, XCUITest, snapshot testing, TDD |
| `ios-debugging` | LLDB, Instruments, crash analysis, memory debugging |
| `swift-patterns` | Swift idioms, protocols, generics, concurrency |
| `fastlane-automation` | CI/CD with Fastlane, match, gym, deliver |
| `spm-management` | Swift Package Manager, local packages, versioning |
| `cocoapods-management` | CocoaPods integration, podspec creation |
| `ios-security` | Keychain, encryption, biometrics, secure storage |
| `networking-layer` | URLSession, Alamofire, async/await networking |
| `swiftui-components` | SwiftUI views, modifiers, animations, state |
| `uikit-patterns` | UIKit views, Auto Layout, table/collection views |
| `core-data-realm` | Core Data, Realm, data persistence |
| `accessibility` | VoiceOver, Dynamic Type, accessibility best practices |
| `app-store-submission` | App Store Connect, metadata, screenshots, review |
| `ios-ck-help` | ClaudeKit help and skill discovery |
| `ui-ux-pro-max` | UI/UX design intelligence, 50+ styles, 97 palettes |

## Android Skills (10)

| Skill | Description |
|-------|-------------|
| `android-architecture` | MVVM, Clean Architecture, modular design patterns |
| `android-testing` | JUnit, Espresso, Robolectric, MockK |
| `android-debugging` | ADB, Logcat, Android Studio profilers |
| `android-security` | Keystore, encryption, biometrics, secure storage |
| `gradle-management` | Gradle builds, dependencies, version catalogs |
| `jetpack-compose-components` | Compose UI, state, navigation, animations |
| `android-xml-layouts` | XML layouts, ConstraintLayout, custom views |
| `google-play-submission` | Google Play Console, release management |
| `kotlin-patterns` | Kotlin idioms, coroutines, flows, sealed classes |
| `room-database` | Room persistence, DAOs, migrations |

## Shared Commands (30)

### Planning & Cooking
- `/brainstorm` - Brainstorm solutions before planning
- `/cook` - Execute implementation plans
- `/cook-auto`, `/cook-auto-fast`, `/cook-auto-parallel` - Automated cooking variants
- `/plan`, `/plan-fast`, `/plan-hard`, `/plan-validate`, `/plan-archive` - Planning variants

### Code Operations
- `/code`, `/code-auto`, `/code-parallel`, `/code-no-test` - Code generation variants
- `/review-codebase`, `/review-codebase-parallel` - Codebase review

### Git Operations
- `/git-cm` - Commit with conventional messages
- `/git-cp` - Commit and push
- `/git-merge` - Merge branches
- `/git-pr` - Create pull requests

### Documentation
- `/docs-summarize`, `/docs-update`, `/docs-init` - Documentation management

### Utilities
- `/scout`, `/scout-ext` - Codebase exploration
- `/debug` - Debugging assistance
- `/ask` - Quick questions
- `/watzup` - Session summary
- `/coding-level` - Set coding experience level (0-5) for tailored output
- `/journal` - Write journal entries for technical failures and setbacks

## iOS Commands (15)

| Command | Description |
|---------|-------------|
| `/build` | Build iOS project with xcodebuild |
| `/test` | Run XCTest/XCUITest suites |
| `/fix` | Fix iOS issues (routing variants: fast/hard/parallel/ui/ci) |
| `/lint` | Run SwiftLint analysis |
| `/arch` | Architecture review and recommendations |
| `/preview` | SwiftUI preview management |
| `/deploy` | Deploy to TestFlight/App Store |
| `/sign` | Code signing and provisioning |
| `/ios-ck-help` | ClaudeKit help for iOS |

## Android Commands (15)

| Command | Description |
|---------|-------------|
| `/build` | Build Android project with Gradle |
| `/test` | Run JUnit/Espresso tests |
| `/fix` | Fix Android issues (routing variants: fast/hard/parallel/ui/ci) |
| `/lint` | Run Android Lint analysis |
| `/arch` | Architecture review and recommendations |
| `/preview` | Compose Preview management |
| `/deploy` | Deploy to Google Play |
| `/sign` | APK/AAB signing configuration |
| `/debug` | ADB debugging assistance |
| `/android-help` | Help for Android development |

## iOS Agents (7)

| Agent | Role |
|-------|------|
| `planner` | Project planning and architecture (auto-detects iOS/Android) |
| `developer` | Code implementation (auto-detects Swift/Kotlin) |
| `swiftui-builder` | SwiftUI interface development |
| `tester` | Testing and quality assurance (auto-detects XCTest/JUnit) |
| `xcode-doctor` | Xcode troubleshooting |
| `fastlane-deployer` | CI/CD and deployment |
| `app-store-publisher` | App Store submission |

## Android Agents (6)

| Agent | Role |
|-------|------|
| `planner` | Project planning and architecture (auto-detects iOS/Android) |
| `developer` | Code implementation (auto-detects Swift/Kotlin) |
| `compose-ui-builder` | Jetpack Compose interface development |
| `tester` | Testing and quality assurance (auto-detects XCTest/JUnit) |
| `gradle-doctor` | Gradle troubleshooting |
| `play-store-deployer` | Google Play deployment |

## Extending with Custom Skills

Use the built-in `skill-creator` skill to create your own skills.

### Quick Start

```
"Create a skill for [your domain/tool]"
```

Claude will automatically use `skill-creator` to generate the skill structure.

### Skill Structure

```
~/.claude/skills/
└── your-skill/
    ├── SKILL.md              # Required: Main instructions (<150 lines)
    ├── references/           # Optional: Domain knowledge
    │   ├── api-patterns.md
    │   └── best-practices.md
    ├── scripts/              # Optional: Executable tools
    │   └── helper.py
    └── assets/               # Optional: Templates, icons
```

### SKILL.md Template

```yaml
---
name: your-skill
description: "Brief description with use cases (<200 chars)"
version: 1.0.0
---

# Your Skill Name

## When to Use
- Use case 1
- Use case 2

## Workflow
1. Step one
2. Step two

## References
- `references/api-patterns.md` - API usage patterns
- `scripts/helper.py` - Helper script for X
```

### Best Practices

| Rule | Why |
|------|-----|
| SKILL.md < 150 lines | Keeps context lean |
| Description < 200 chars | Enables auto-activation |
| Split into references | Progressive disclosure |
| Scripts < 150 lines each | Modular, maintainable |

### Example: Creating an iOS Networking Skill

```
"Create a skill for handling URLSession with async/await patterns"
```

Output:
```
~/.claude/skills/ios-networking-async/
├── SKILL.md
├── references/
│   ├── error-handling.md
│   └── retry-patterns.md
└── scripts/
    └── generate-api-client.py
```

### Skill Activation

Skills activate automatically when:
- User's request matches skill description keywords
- Related files are being edited
- Explicitly invoked: "Use the [skill-name] skill"

### Tips

1. **Combine related topics** - `cloudflare-r2` + `cloudflare-workers` → `cloudflare`
2. **Reference, don't inline** - Keep SKILL.md lean, put details in `references/`
3. **Scripts for repetition** - Automate boilerplate generation
4. **Test activation** - Ask Claude "What skills would you use for X?"

## Uninstallation

```bash
# Uninstall (interactive)
tpp-mobile-agentic-kit-uninstall

# Uninstall specific platform
tpp-mobile-agentic-kit-uninstall --platform ios

# Force uninstall without prompts
tpp-mobile-agentic-kit-uninstall -y
```

## Project Structure

```
tpp-mobile-agentic-kit/
├── bin/
│   ├── install.cjs          # Universal installer
│   └── uninstall.cjs         # Universal uninstaller
├── src/
│   ├── shared/               # Shared across platforms
│   │   ├── commands/         # 29 shared commands
│   │   ├── output-styles/    # Coding level output styles
│   │   ├── scripts/          # Utility scripts
│   │   └── docs/             # Shared documentation
│   ├── platform/             # AI platform configs
│   │   ├── claude/           # Claude Code (CLAUDE.md, hooks)
│   │   ├── codex/            # Codex CLI (AGENTS.md, config)
│   │   └── antigravity/      # Antigravity (GEMINI.md, workflows)
│   └── mobile/               # Mobile platform content
│       ├── ios/              # iOS Native
│       │   ├── skills/       # 17 iOS skills
│       │   ├── agents/       # 7 iOS agents
│       │   ├── commands/     # 15 iOS commands
│       │   ├── rules/        # iOS development rules
│       │   └── workflows/    # iOS workflows
│       └── android/          # Android Native
│           ├── skills/       # 10 Android skills
│           ├── agents/       # 6 Android agents
│           ├── commands/     # 15 Android commands
│           ├── rules/        # Android development rules
│           └── workflows/    # Android workflows
└── tests/                    # Test suite
```

## Manifest

Installation state is tracked in `~/.tpp-mobile-agentic-kit.json`:

```json
{
  "version": "1.0.0",
  "installedAt": "2026-02-03T...",
  "aiPlatform": "claude",
  "mobilePlatforms": ["ios", "android"],
  "symlinks": [...],
  "settingsModified": true
}
```

## Requirements

- Node.js >= 16.0.0
- One of: Claude Code, Codex CLI, or Google Antigravity installed
- macOS, Linux, or Windows (WSL recommended)

## Migration from ios-claudekit

See [MIGRATION.md](MIGRATION.md) for upgrade instructions.

## Development

### Running Tests

```bash
npm test
```

### Test Individual Components

```bash
npm run test:structure   # Directory structure
npm run test:hooks       # Hook syntax validation
npm run test:skills      # Skills verification
npm run test:commands    # Commands verification
npm run test:installer   # Installer/uninstaller syntax
```

### Help System

```bash
# Show all skills, commands, agents
python3 src/shared/scripts/ios-ck-interactive-help-parser-for-skills-commands-agents.py

# Filter by platform
python3 src/shared/scripts/ios-ck-interactive-help-parser-for-skills-commands-agents.py --ios
python3 src/shared/scripts/ios-ck-interactive-help-parser-for-skills-commands-agents.py --android

# Search
python3 src/shared/scripts/ios-ck-interactive-help-parser-for-skills-commands-agents.py test
```

### Adding New Skills

1. Create skill directory: `src/mobile/{ios|android}/skills/your-skill/`
2. Add `SKILL.md` with YAML frontmatter:
   ```yaml
   ---
   name: your-skill
   description: "Brief description"
   version: 1.0.0
   ---
   # Your Skill Content
   ```
3. Run tests: `npm test`

### Adding New Commands

1. Create command file: `src/mobile/{ios|android}/commands/your-command.md`
2. Add YAML frontmatter with `description` field
3. Run tests: `npm test`

## Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feat/your-feature`
3. Make changes and run tests: `npm test`
4. Commit with conventional commits: `git commit -m "feat: add new feature"`
5. Push and create PR

## License

MIT
