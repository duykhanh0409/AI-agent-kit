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
- Keep view models free of UIKit/SwiftUI rendering details when the existing architecture allows it.
- Keep SwiftUI views small. Extract subviews or modifiers when `body` becomes hard to scan.
- Use semantic colors and text styles to support Dark Mode and Dynamic Type.
- Add accessibility labels, hints, traits, and grouping for interactive or custom UI.
- Do not store credentials, tokens, or sensitive data in `UserDefaults`; use Keychain or the app's secure storage abstraction.
- Do not log secrets, tokens, PII, or raw credentials.
