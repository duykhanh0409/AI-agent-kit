---
name: "iOS Swift Standards"
description: "Swift, SwiftUI, UIKit, architecture, safety, and app-quality rules for iOS code."
applyTo: "**/*.swift,**/*.xcodeproj/**,**/*.xcworkspace/**,**/Package.swift,**/Podfile"
---

# iOS Swift Standards

- Use UpperCamelCase for types and lowerCamelCase for properties, methods, and local variables.
- Prefer value types. Use classes when identity, inheritance, Objective-C interop, or shared mutable reference semantics are required.
- Do not add force unwraps or force casts unless there is a documented invariant and no reasonable safer option.
- Use `guard` for early exits and optional binding for nullable values.
- Prefer protocol-based dependencies and initializer injection for testability.
- Follow Clean MVVM + Router + DI Container unless the target repo documents a different approved architecture.
- Keep view models free of UIKit, ViewController references, direct navigation, concrete repositories, and singleton access.
- ViewModels call UseCases only and expose display state through `<Name>ViewState`, not raw transport or domain entities.
- Use `AsyncStream<<Name>Output>` for one-way events such as navigation requests and alerts.
- ViewControllers bind state, observe output, forward user actions, and show alerts; they do not own business logic or app navigation.
- Routers own screen transitions and expose a route handler such as `handle(_ route:)`.
- DI Containers assemble concrete dependencies; feature classes should depend on protocols.
- UseCases are protocol-backed and focused on one responsibility.
- Repositories are protocol-backed, stateless where possible, `Sendable` when appropriate, and convert response DTOs into domain entities.
- Keep SwiftUI views small. Extract subviews or modifiers when `body` becomes hard to scan.
- Use semantic colors and text styles to support Dark Mode and Dynamic Type.
- Add accessibility labels, hints, traits, and grouping for interactive or custom UI.
- Do not store credentials, tokens, or sensitive data in `UserDefaults`; use Keychain or the app's secure storage abstraction.
- Do not log secrets, tokens, PII, or raw credentials.
- Prefer async/await for new asynchronous code. Repositories and lower layers should use `async throws` and propagate typed app errors instead of swallowing failures.
- Do not introduce feature-specific `Error` types when the app has a shared error model such as `AppError`.
- Do not use `try!`, silent `catch {}`, or `try?` where an error should affect user-visible state.

## Naming

Use the target repository's names first. If there is no local convention, prefer:

| Component | Pattern |
| --- | --- |
| ViewController | `<Name>ViewController` |
| ViewModel | `<Name>ViewModel` |
| UseCase protocol | `<Name>UseCaseProtocol` |
| UseCase implementation | `<Name>UseCase` |
| Repository protocol | `<Name>RepositoryProtocol` |
| Repository implementation | `<Name>Repository` |
| Router protocol | `<Name>Routing` |
| Router implementation | `<Name>Router` |
| DI Container | `<Name>DIContainer` |
| State enum | `<Name>ViewState` |
| Output enum | `<Name>Output` |
| Route enum | `<Name>Route` |
