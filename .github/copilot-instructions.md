---
applyTo: "**"
---

# iOS Copilot Kit Instructions

This repository is an iOS-only GitHub Copilot customization kit. Treat GitHub Copilot in VS Code as the target runtime.

When this kit is installed into a company iOS app, the app's own architecture, security, testing, CI, and release rules take precedence over generic iOS advice. If a target repo provides `AGENTS.md`, ADRs, API specs, Figma links, PR templates, or existing team docs, read and follow them before proposing implementation.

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

## Company Architecture Baseline

Default to the company iOS architecture unless the target repository clearly uses another approved pattern:

```text
View / ViewController
  -> ViewModel
  -> UseCase
  -> Repository
  -> DataSource

Router owns navigation.
DI Container assembles concrete dependencies.
```

- Use Clean MVVM + Router + DI Container for new feature work and refactors.
- View/ViewController owns UI setup, layout, state observation, user-action forwarding, and alert presentation only.
- ViewController must not contain business logic, API calls, `Singleton.*` access, or direct navigation such as `pushViewController` / `present` for screen transitions.
- ViewModel calls UseCases only. It must not import UIKit, reference ViewControllers, own navigation, call Repositories directly, or access `Singleton.*`.
- Mark ViewModels `@MainActor` at the type level.
- UIKit maintenance work may expose `viewState` through `ObservableObject` + `@Published`.
- SwiftUI migration work should introduce a separate `@Observable` Store for display state and keep the ViewModel as the owner/coordinator.
- Emit one-way UI/navigation events through `AsyncStream<<Name>Output>`.
- UseCase types are protocol-backed and have one responsibility.
- Repository types are protocol-backed, stateless where possible, `final class` or `struct`, and map transport responses into domain entities before returning.
- Router handles navigation through a clear route API, such as `handle(_ route:)`, and is never stored in the ViewModel.
- DI Container is the normal place for concrete dependency assembly.

## Working Standards

- Read before editing. Identify the relevant Xcode project, scheme, targets, and nearby code patterns.
- Keep changes focused on the requested workflow or feature.
- Prefer the company architecture baseline over generic MVVM/Coordinator advice.
- Avoid force unwraps, force casts, global mutable state, and hidden side effects.
- Put UI updates on `@MainActor` or the main thread.
- Prefer async/await for new asynchronous Swift code.
- Add or update tests for business logic, regressions, and critical UI flows.
- Run the narrowest useful verification first, then broaden when risk justifies it.

## Source of Truth and Guardrails

- Verify API request/response fields, nullable values, and error codes against the API/OpenAPI source of truth before implementing networking or repository code.
- Verify UI layout, copy, component behavior, empty states, and loading/error behavior against the design source of truth when available.
- If an architecture decision is needed or an existing ADR would be changed, propose an ADR instead of silently creating a new convention.
- Do not add new dependencies, change signing/provisioning, modify auth flow, alter Firebase configuration, or edit global CI/release files unless the user explicitly approves that scope.
- Do not log PII, credentials, tokens, card data, passwords, or raw sensitive payloads.
- Store tokens and credentials in Keychain or the app's approved secure storage abstraction, never in `UserDefaults`.

## Planning Artifacts

Plans live in `plans/{YYMMDD-HHMM-slug}/` and should contain:

- `plan.md` with a short overview and phase list.
- `phase-XX-{name}.md` files with ownership boundaries, implementation steps, tests, and success criteria.
- `reports/` for brainstorm, investigation, and review notes when useful.

## Delivery Bar

Before claiming completion:

- Build or explain why build could not be run.
- Run tests or explain why tests could not be run.
- Confirm architecture boundaries were preserved or explain any approved deviation.
- Summarize changed files and risk.
- Call out follow-up work that should not be hidden inside the current task.
