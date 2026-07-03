---
name: iOS Engineering
description: iOS-specific engineering conventions for Swift, SwiftUI, UIKit, Xcode, tests, and release workflows.
applyTo: "**/*.swift,**/*.xcodeproj/**,**/*.xcworkspace/**,**/Podfile,**/Package.swift"
---

# iOS Engineering

- Prefer MVVM or Clean Architecture when the surrounding codebase already uses it.
- Use Swift concurrency intentionally; keep UI updates on the main actor.
- Preserve existing SwiftUI/UIKit patterns instead of mixing frameworks casually.
- Validate with XCTest/XCUITest or targeted build commands when available.
- Use SwiftLint when the project has it configured.
- Protect signing assets, provisioning profiles, certificates, keychains, and secrets.
- For App Store or Fastlane work, separate metadata changes from build/signing changes.
