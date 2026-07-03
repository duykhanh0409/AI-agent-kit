# Mobile Development with tpp-mobile-agentic-kit

## Workflows & Rules
- Primary workflow: `~/.codex/rules/primary-workflow.md`
- Development rules: `~/.codex/rules/development-rules.md`
- Orchestration: `~/.codex/rules/orchestration-protocol.md`
- Documentation: `~/.codex/rules/documentation-management.md`

## Skills
Activate skills with `$skill-name` syntax or let Codex auto-select:
- **iOS**: xcode-build, ios-architecture, ios-testing, swift-patterns, swiftui-components, uikit-patterns, spm-management, cocoapods-management, core-data-realm, networking-layer, ios-security, accessibility, app-store-submission, fastlane-automation, ios-debugging
- **Android**: android-architecture, android-testing, android-debugging, android-security, gradle-management, jetpack-compose-components, android-xml-layouts, google-play-submission, kotlin-patterns, room-database
- **Shared**: brainstorm, skill-creator, ui-ux-pro-max, ai-red-team

**Skill invocation:** `$xcode-build` or describe the task and Codex will route automatically.

## Profiles
Use profiles for specialized workflows:
```bash
codex exec --profile planner "Create implementation plan"
codex exec --profile developer "Implement the feature"
codex exec --profile tester "Run unit tests"
codex exec --profile code-reviewer "Review the changes"
codex exec --profile ai-red-teamer "Review /cook for prompt and tool risks"
```

## Agentic Assurance
- Risk policy: `~/.codex/rules/agentic-risk-policy.md`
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

## Subagent Delegation
For complex tasks, Codex can spawn isolated subagents:
- Each subagent gets its own temp workdir and AGENTS.md persona
- Use `codex exec --profile <agent-name>` for controlled execution
- Results return to orchestrating agent to conserve context

## Sandbox Modes
- `--sandbox read-only`: Safe exploration
- `--sandbox workspace-write`: Modify only project files
- `--sandbox danger-full-access`: Full system access (use with caution)
