# Mobile Development with tpp-mobile-agentic-kit

## Workflows & Rules
- Primary workflow: `~/.gemini/antigravity/rules/primary-workflow.md`
- Development rules: `~/.gemini/antigravity/rules/development-rules.md`
- Orchestration: `~/.gemini/antigravity/rules/orchestration-protocol.md`
- Documentation: `~/.gemini/antigravity/rules/documentation-management.md`

Project overrides: `.agent/rules/` (optional)

## Skills
Global skills at `~/.gemini/antigravity/skills/` or project-scoped at `.agent/skills/`:
- **iOS**: xcode-build, ios-architecture, ios-testing, swift-patterns, swiftui-components, uikit-patterns, spm-management, cocoapods-management, core-data-realm, networking-layer, ios-security, accessibility, app-store-submission, fastlane-automation, ios-debugging
- **Android**: android-architecture, android-testing, android-debugging, android-security, gradle-management, jetpack-compose-components, android-xml-layouts, google-play-submission, kotlin-patterns, room-database
- **Shared**: brainstorm, skill-creator, ui-ux-pro-max, ai-red-team

Agent auto-detects relevant skills based on task description.

## Slash Commands
Use `/command` to trigger workflows in `.agent/workflows/`:
- `/build` - Build app (iOS xcodebuild / Android Gradle)
- `/test` - Run unit tests
- `/lint` - Run linter (SwiftLint / ktlint+detekt)
- `/fix` - Fix build/test errors
- `/deploy` - Deploy (Fastlane / Gradle bundleRelease)
- `/review` - Code review

## Agentic Assurance
- Risk policy: `~/.gemini/antigravity/rules/agentic-risk-policy.md`
- Harness runtime: `agentic-harness dry-run cook "task"` for local workflow dry-runs and audit artifacts
- Red team focus: prompt injection, context poisoning, tool/MCP abuse, multi-agent drift, data leakage, unsafe autonomy

## Principles
YAGNI, KISS, DRY. Keep files <200 lines. Use kebab-case for file names.

## Platform Conventions

### iOS
- Use TPDateFormatter with hard-coded AM/PM
- MVVM + Clean Architecture
- XCTest + XCUITest for testing
- SwiftLint for code quality

### Android
- MVVM + Clean Architecture
- Kotlin Coroutines + Flow
- JUnit + Espresso for testing
- Gradle Kotlin DSL preferred

## Terminal Policies
- **Off**: Require approval for all commands
- **Auto**: Auto-approve safe commands (recommended)
- **Turbo**: Auto-execute all marked steps (use `// turbo` prefix)

## SubAgent Delegation
For complex tasks, dispatch to Mission Control:
- Each sub-agent operates independently with isolated context
- View status, artifacts, and approval requests in dashboard
- Results return to orchestrator to conserve tokens
