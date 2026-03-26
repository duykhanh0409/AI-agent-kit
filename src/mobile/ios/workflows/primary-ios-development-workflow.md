# Primary iOS Development Workflow

## Overview
Standardized workflow for iOS feature development from planning to deployment.

## Workflow Stages

### 1. Planning
**Agent**: `planner`

**Actions**:
- Create implementation plan in `./plans/YYMMDD-HHMM-feature-name/`
- Break down into phases with file ownership boundaries
- Define success criteria and testing requirements
- Identify dependencies and parallelization opportunities
- Document architecture decisions

**Outputs**:
- `plan.md` - Overview with phase links
- `phase-XX-*.md` - Detailed implementation steps per phase
- `research/` - Technical research reports if needed

**Validation**:
- All phases have clear file ownership
- No file conflicts between parallel phases
- Dependencies properly sequenced

---

### 2. Code Implementation
**Agent**: `developer`

**Actions**:
- Read assigned phase file from plan directory
- Implement features following Swift style guide
- Keep files <200 lines, extract when needed
- Follow YAGNI, KISS, DRY principles
- Use composition over inheritance
- Run SwiftLint after each file modification

**Code Standards**:
- UpperCamelCase types, lowerCamelCase properties/methods
- Use `[weak self]` in closures to prevent retain cycles
- No force unwraps - use optional binding or guard
- All UI updates on @MainActor or main thread
- Prefer async/await over GCD
- Struct over class unless reference semantics needed

**File Management**:
- Only modify files in phase's ownership list
- Extract extensions to separate files at 100+ lines
- Split SwiftUI views when body exceeds 50 lines
- Create focused service classes for business logic

**Compilation**:
- Run `xcodebuild` after each significant change
- Fix all compiler warnings immediately
- Ensure zero warnings before moving to testing

**Outputs**:
- Modified source files with clean, documented code
- New files following project structure
- SwiftLint compliant code

---

### 3. Testing
**Agent**: `tester`

**Actions**:
- Write XCTest unit tests for business logic (70%+ coverage)
- Write XCUITest UI tests for critical user flows
- Test edge cases: nil, empty, error states
- Ensure tests run fast (unit <5s, UI <30s)
- No flaky tests - must pass consistently

**Test Requirements**:
- All public methods have unit tests
- Error handling paths tested
- UI flows tested on simulator
- No skipped tests (fix or remove)
- Mock external dependencies

**Commands**:
```bash
# Run unit tests
xcodebuild test -scheme YourApp -destination 'platform=iOS Simulator,name=iPhone 15'

# Run with coverage
xcodebuild test -scheme YourApp -enableCodeCoverage YES
```

**Validation**:
- All tests pass on first run
- No skipped or disabled tests
- Coverage meets minimum threshold
- Tests are maintainable and readable

**Important**:
- **DO NOT** skip failing tests to pass CI
- **DO NOT** use fake data or mocks just to pass tests
- Fix tests following recommendations, re-run until green

---

### 4. Code Review
**Agent**: `code-reviewer`

**Actions**:
- Review using checklist: `src/mobile/ios/rules/code-review-checklist-for-ios-pull-requests.md`
- Verify code quality (no force unwraps, retain cycles, main thread UI)
- Check architecture compliance
- Validate testing coverage
- Assess performance implications
- Review security practices
- Verify accessibility support

**Focus Areas**:
- Memory management and leak prevention
- Threading and concurrency correctness
- SwiftUI best practices
- Error handling completeness
- File size and code organization

**Outputs**:
- Review report with findings and recommendations
- Approved/Changes Requested status

---

### 5. Integration
**Agent**: `developer` or `build-doctor`

**Actions**:
- Build project with zero warnings
- Test on iOS simulator (latest iOS version)
- Test on physical device if available
- Verify no merge conflicts with main branch
- Ensure dependencies are properly resolved

**Build Commands**:
```bash
# Clean build
xcodebuild clean build -scheme YourApp

# Build for simulator
xcodebuild build -scheme YourApp -destination 'platform=iOS Simulator,name=iPhone 15'

# Build for device
xcodebuild build -scheme YourApp -destination 'generic/platform=iOS'
```

**Validation**:
- Zero compiler warnings
- All schemes build successfully
- SwiftLint passes
- Package dependencies resolved
- No breaking changes to public APIs

---

### 6. Deployment
**Agent**: `release-manager`

**Actions**:
- Increment version/build number
- Update CHANGELOG.md
- Create release branch
- Run Fastlane lanes for distribution
- Upload to TestFlight (beta) or App Store (production)

**Fastlane Commands**:
```bash
# Beta deployment
fastlane beta

# Production deployment
fastlane release

# Screenshots
fastlane screenshots
```

**Pre-Release Checklist**:
- All tests passing on CI
- Version numbers incremented
- Release notes written
- App Store metadata updated
- Screenshots current

**Outputs**:
- Build uploaded to App Store Connect
- TestFlight build available to testers
- Release tagged in git

---

## Workflow Variations

### Bug Fix Workflow
1. Delegate to `debugger` to analyze issue
2. Implement fix via `developer`
3. Add regression test via `tester`
4. Review via `code-reviewer`
5. Hot-fix deployment if critical

### Feature Workflow
1. Full planning with `planner`
2. Parallel research via multiple `researcher` agents
3. Phased implementation via `developer`
4. Comprehensive testing via `tester`
5. Review and integration
6. Staged rollout via `release-manager`

---

## Agent Selection Guide

- **planner**: Feature planning, phase breakdown, architecture design
- **developer**: Core implementation, refactoring, bug fixes
- **ui-builder**: SwiftUI views, UIKit interfaces, custom components
- **tester**: Unit tests, UI tests, integration tests
- **code-reviewer**: Code review, architecture validation, best practices
- **build-doctor**: Build issues, dependency conflicts, CI/CD fixes
- **release-manager**: Version management, deployment, release notes
- **debugger**: Issue diagnosis, crash analysis, performance profiling

---

## Success Criteria
- Code compiles with zero warnings
- All tests pass consistently
- SwiftLint rules satisfied
- Code review approved
- Documentation updated
- CI/CD pipeline green
