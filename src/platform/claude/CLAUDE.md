# Mobile Development with tpp-mobile-agentic-kit

## First Step (Required)
**Always run `/docs-init` first** when starting work on any project to analyze codebase and create/update documentation.

## Workflows & Rules
- Primary workflow: `$HOME/.claude/rules/primary-workflow.md`
- Development rules: `$HOME/.claude/rules/development-rules.md`
- Orchestration: `$HOME/.claude/rules/orchestration-protocol.md`
- Documentation: `$HOME/.claude/rules/documentation-management.md`

## Skills
- **iOS**: xcode-build, ios-architecture, ios-testing, swift-patterns, swiftui-components, uikit-patterns, spm-management, cocoapods-management, core-data-realm, networking-layer, ios-security, accessibility, app-store-submission, fastlane-automation, ios-debugging
- **Android**: android-architecture, android-testing, android-debugging, android-security, gradle-management, jetpack-compose-components, android-xml-layouts, google-play-submission, kotlin-patterns, room-database
- **Shared**: brainstorm, skill-creator, ui-ux-pro-max, ai-red-team

## Agentic Assurance
- Red team workflows: `/redteam`, `/redteam-agent`, `/redteam-prompt`, `/redteam-mcp`, `/redteam-report`
- Risk policy: `$HOME/.claude/rules/agentic-risk-policy.md`
- Harness runtime: `agentic-harness dry-run cook "task"` for local workflow dry-runs and audit artifacts

## Principles
YAGNI, KISS, DRY. Keep files <200 lines. Use kebab-case for file names.

## Documentation Management

### Docs Structure
```
./docs/
├── project-overview-pdr.md    # Project overview
├── codebase-summary.md        # Codebase structure
├── system-architecture.md     # Architecture docs
├── code-standards.md          # Coding standards
├── development-roadmap.md     # Milestones & progress
└── project-changelog.md       # Change history
```

### Auto-Update Triggers
Update docs when:
- Feature implementation complete → Update roadmap + changelog
- Major milestone reached → Review roadmap phases
- Bug fix applied → Document in changelog
- Architecture changes → Update system-architecture.md

### Plan Structure
```
./plans/{YYMMDD-HHMM-slug}/
├── plan.md                    # Overview (<80 lines)
├── phase-01-*.md              # Phase details
├── phase-02-*.md
├── research/                  # Research reports
└── reports/                   # Scout/brainstorm reports
```

### Phase File Contents
- Overview (priority, status)
- Requirements (functional, non-functional)
- Architecture (design, data flow)
- Related Code Files (modify, create, delete)
- Implementation Steps
- Success Criteria
- Risk Assessment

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
