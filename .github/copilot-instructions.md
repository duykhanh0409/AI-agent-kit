---
applyTo: "**"
---

# iOS Copilot Kit Instructions

This repository is an iOS-only GitHub Copilot customization kit. Treat GitHub Copilot in VS Code as the target runtime.

## Default Workflow

Use this sequence for feature work:

1. `/brainstorm` when the request is vague, risky, or architecture-heavy.
2. `/plan` when the task is clear enough to turn into implementation phases.
3. `/cook` only after a plan exists and the user has approved the direction.
4. `/review` before delivery.

For bug work, use `/fix` first, then run targeted tests and review.

## iOS Scope

- Keep all guidance iOS-native unless the user explicitly asks otherwise.
- Do not introduce Android, Gradle, Kotlin, Java, Claude Code, Codex, or Antigravity setup.
- Prefer Swift, SwiftUI/UIKit, XCTest/XCUITest, Xcode, Swift Package Manager, CocoaPods, SwiftLint, and Fastlane patterns.
- When the target app already has conventions, follow those conventions over generic advice.

## Working Standards

- Read before editing. Identify the relevant Xcode project, scheme, targets, and nearby code patterns.
- Keep changes focused on the requested workflow or feature.
- Prefer MVVM, Clean Architecture, Coordinator, and dependency injection when they match the existing app.
- Avoid force unwraps, force casts, global mutable state, and hidden side effects.
- Put UI updates on `@MainActor` or the main thread.
- Prefer async/await for new asynchronous Swift code.
- Add or update tests for business logic, regressions, and critical UI flows.
- Run the narrowest useful verification first, then broaden when risk justifies it.

## Planning Artifacts

Plans live in `plans/{YYMMDD-HHMM-slug}/` and should contain:

- `plan.md` with a short overview and phase list.
- `phase-XX-{name}.md` files with ownership boundaries, implementation steps, tests, and success criteria.
- `reports/` for brainstorm, investigation, and review notes when useful.

## Delivery Bar

Before claiming completion:

- Build or explain why build could not be run.
- Run tests or explain why tests could not be run.
- Summarize changed files and risk.
- Call out follow-up work that should not be hidden inside the current task.
