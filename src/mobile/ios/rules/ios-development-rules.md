# iOS Development Rules

## Memory Management
- **ARC Compliance**: All code uses Automatic Reference Counting
- **Weak References**: Use `[weak self]` in closures to prevent retain cycles
- **Unowned Usage**: Only when lifetime guarantee exists (parent-child relationships)
- **Leaks Detection**: Run Instruments Leaks tool before major releases
- **Deinit Logging**: Add deinit methods to critical objects for memory tracking

## Threading & Concurrency
- **Main Thread UI**: All UI updates MUST occur on main thread
- **Async/Await Preferred**: Use Swift concurrency over GCD when possible
- **@MainActor Usage**: Apply to UI-bound classes and methods
- **Background Tasks**: Use Task for async operations, URLSession for network
- **Thread Safety**: Protect shared state with actors or dispatch queues

## Lifecycle Management
- **Background/Foreground**: Handle `sceneDidEnterBackground`, `sceneWillEnterForeground`
- **State Restoration**: Implement state saving for user-facing screens
- **Memory Warnings**: Respond to `didReceiveMemoryWarning`, clear caches
- **App Lifecycle**: Use `@UIApplicationDelegateAdaptor` or scene delegates properly
- **Resource Cleanup**: Release heavy resources (images, data) when backgrounded

## File Size Management
- **200 Line Limit**: Keep individual files under 200 lines
- **Extension Extraction**: Move protocols, helpers to separate files
- **Composition Over Inheritance**: Prefer protocols + structs over deep class hierarchies
- **SwiftUI Views**: Extract subviews when body exceeds 50 lines
- **Service Classes**: Split large services into focused, single-responsibility modules

## Core Principles
- **YAGNI**: Don't build features until needed
- **KISS**: Simple solutions over clever complexity
- **DRY**: Extract reusable components, avoid copy-paste

## Build & Compilation
- **Zero Warnings**: Treat warnings as errors, fix before merging
- **SwiftLint**: Run linter on all code, enforce project rules
- **Incremental Builds**: Keep modules focused to improve build times
- **No Deprecated APIs**: Migrate away from deprecated iOS APIs immediately

## Dependencies
- **Swift Package Manager**: Preferred over CocoaPods/Carthage
- **Minimal Dependencies**: Evaluate necessity before adding third-party libs
- **Version Pinning**: Lock major versions to prevent breaking changes
- **Security Audits**: Review dependencies for known vulnerabilities

## Error Handling
- **No Silent Failures**: Log all errors, surface critical ones to users
- **Result Types**: Use `Result<T, Error>` for failable operations
- **Throws When Appropriate**: Use `throws` for recoverable errors
- **Crash Prevention**: Avoid force unwraps, validate inputs

## Testing Requirements
- **Unit Test Coverage**: 70%+ for business logic and services
- **UI Test Coverage**: Critical user flows must have UI tests
- **No Skipped Tests**: Fix or remove failing tests, don't skip
- **Fast Tests**: Unit tests run in <5s, UI tests <30s
