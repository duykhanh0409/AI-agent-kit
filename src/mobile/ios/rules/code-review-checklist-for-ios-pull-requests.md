# Code Review Checklist for iOS Pull Requests

## Code Quality
- [ ] No force unwraps (`!`) - use optional binding or guard statements
- [ ] No retain cycles - check `[weak self]` in closures
- [ ] All UI updates on main thread - verify @MainActor or DispatchQueue.main
- [ ] Proper error handling - no silent `try?` without logging
- [ ] SwiftLint passing - zero warnings or errors
- [ ] No compiler warnings - build succeeds cleanly
- [ ] No deprecated API usage - migrated to current iOS APIs
- [ ] Proper access control - internal/private/public correctly applied

## Architecture & Design
- [ ] Follows established patterns - MVVM/MVC/TCA consistency
- [ ] Separation of concerns - UI, business logic, data layers distinct
- [ ] Reusable components - extracted where appropriate
- [ ] File size <200 lines - split if exceeded
- [ ] Protocol conformance - properly implemented
- [ ] Dependency injection - no hardcoded dependencies
- [ ] Single responsibility - each type has one clear purpose

## Testing
- [ ] Unit tests added - for business logic and services
- [ ] UI tests added - for critical user flows
- [ ] Edge cases covered - null, empty, error states tested
- [ ] No flaky tests - tests pass consistently
- [ ] Tests are fast - unit <5s, UI <30s
- [ ] Mock/stub usage - external dependencies isolated
- [ ] Code coverage maintained - 70%+ for new code

## Performance
- [ ] No unnecessary @MainActor - async work off main thread
- [ ] Lazy loading - heavy resources loaded on demand
- [ ] Image caching - remote images properly cached
- [ ] Memory leaks checked - Instruments Leaks run if needed
- [ ] Efficient algorithms - no O(n²) in loops over large data
- [ ] Background task handling - long operations don't block UI
- [ ] Proper resource cleanup - deinit releases resources

## Security
- [ ] No hardcoded secrets - API keys, tokens in config/Keychain
- [ ] Keychain usage - sensitive data stored securely
- [ ] Certificate pinning - if applicable for network security
- [ ] Input validation - user input sanitized
- [ ] Authentication handled - proper token management
- [ ] Data encryption - sensitive data encrypted at rest
- [ ] HTTPS enforced - no plain HTTP requests

## Accessibility
- [ ] VoiceOver labels - all interactive elements labeled
- [ ] Dynamic Type support - text scales with system settings
- [ ] Color contrast - meets WCAG AA standards (4.5:1 minimum)
- [ ] Touch targets - minimum 44x44pt for tappable elements
- [ ] Accessibility traits - buttons, headers, etc. properly marked
- [ ] Voice Control support - elements have accessibility identifiers

## User Experience
- [ ] Loading states - spinners/skeletons for async operations
- [ ] Error messages - user-friendly, actionable feedback
- [ ] Empty states - guidance when no data available
- [ ] Offline handling - graceful degradation without network
- [ ] Animations smooth - 60fps, no janky transitions
- [ ] Navigation flow - logical, intuitive user journey

## Documentation
- [ ] Code comments - complex logic explained (why, not what)
- [ ] Doc comments - public APIs documented with `///`
- [ ] README updated - if feature affects setup/usage
- [ ] Architecture docs - significant changes documented
- [ ] CHANGELOG updated - user-facing changes noted

## Version Control
- [ ] Atomic commits - each commit is logical, buildable unit
- [ ] Descriptive messages - conventional commit format
- [ ] No sensitive data - .env, credentials excluded
- [ ] Clean history - no merge commits in feature branch
- [ ] Branch naming - follows convention (feature/fix/chore)

## Integration
- [ ] Builds successfully - xcodebuild succeeds
- [ ] Simulator tested - runs on latest iOS simulator
- [ ] Device tested - runs on physical device
- [ ] CI/CD passing - all automated checks green
- [ ] No conflicts - cleanly merges with target branch
- [ ] Dependencies updated - Package.resolved committed if changed
- [ ] Breaking changes documented - migration guide if needed

## Final Checks
- [ ] PR description complete - summary, test plan, screenshots
- [ ] Self-review done - reviewed own diff before requesting review
- [ ] Related issues linked - references ticket numbers
- [ ] Reviewers assigned - appropriate team members tagged
- [ ] Draft status removed - ready for review
