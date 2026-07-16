# AGENTS.md - AI Governance Rules

This document is the top-level governance contract for AI agents working in an iOS app after this kit is installed.

These rules are intentionally conservative. Target repository instructions, ADRs, security policies, PR templates, and human reviewer guidance take precedence when they are more specific.

## Default Tech Stack

Do not change the target app's stack without explicit human approval. For company iOS work, assume:

| Area | Default |
| --- | --- |
| Language | Swift |
| UI | SwiftUI for new screens, UIKit for existing screens unless the repo says otherwise |
| Architecture | Clean MVVM + Router + DI Container |
| Async | async/await, with Combine kept where existing UIKit maintenance code already uses it |
| Dependency management | Follow the target repo: SPM, CocoaPods, or both |
| Testing | Swift Testing for new supported tests, XCTest/XCUITest for existing areas |
| CI | Follow the target repo; do not replace Jenkins/GitHub Actions conventions casually |

## Architecture Invariants

- Use Clean MVVM + Router + DI Container as the baseline for new implementation and refactoring.
- View/ViewController binds state, observes output, forwards user actions, and presents alerts.
- View/ViewController must not contain business logic, API calls, singleton access, or direct screen navigation.
- ViewModel is `@MainActor` at the type level.
- ViewModel calls UseCases only and never calls Repositories or DataSources directly.
- ViewModel must not import UIKit, store Router references, or create ViewControllers.
- UIKit maintenance code may expose `viewState` with `ObservableObject` + `@Published`.
- SwiftUI migration code should use a separate `@Observable` Store for display state.
- Output events use `AsyncStream<Output>` for navigation and alerts.
- UseCases are protocol-backed and focused on one responsibility.
- Repositories are protocol-backed, stateless where possible, and map response data into domain entities.
- Router owns navigation and should expose a route handler such as `handle(_ route:)`.
- DI Container is the normal location for concrete dependency assembly.

## Source of Truth

Before implementation, check the relevant source of truth when available:

- API/OpenAPI specs for request/response fields, nullability, and error codes.
- Figma or design specs for layout, copy, component behavior, and states.
- ADRs for accepted architecture decisions.
- Existing feature folders for local naming, dependency injection, test, and file-placement conventions.
- PR template and CODEOWNERS for required review and verification.

## Restricted Changes

Do not perform these without explicit user approval:

- Add a new dependency, xcframework, package, or pod.
- Change signing, provisioning, entitlements, or certificates.
- Change auth initialization, auth flow, or secure token handling.
- Modify Firebase configuration files or analytics contracts.
- Edit global CI/release files.
- Push directly to protected branches.
- Rewrite architecture boundaries outside the approved task scope.

## Security

- Never hardcode credentials, tokens, API keys, base URLs that should come from config, or personal data.
- Store tokens in Keychain or the approved secure storage abstraction.
- Do not log card numbers, CVV, passwords, tokens, user identifiers, or raw sensitive payloads.
- Use HTTPS for network requests.
- Avoid `try!`, force unwraps, force casts, and silent error handling in production code.

## Testing

- Add or update tests for new or changed ViewModel, UseCase, Repository, Router, and other non-View logic.
- View/ViewController tests are not required by default unless the target repo requires them or the behavior is critical.
- New tests should follow the target repo's current framework and naming convention.
- Do not skip, weaken, or delete failing tests just to make CI green.
- Run the narrowest useful verification first, then the impacted suite before delivery.

## Delivery

Before claiming completion, report:

- The build/test/lint commands that were run, or why they could not run.
- Changed files and architecture boundaries touched.
- Any restricted changes that were avoided or need human approval.
- Remaining risks or follow-up work.
