# iOS Documentation Management Protocol

## Overview
Systematic approach to maintaining project documentation in sync with codebase evolution.

---

## Documentation Structure

Standard docs directory for iOS projects:
```
./docs/
├── project-overview.md           # Project purpose, goals, stakeholders
├── system-architecture.md        # Technical architecture, components, data flow
├── code-standards.md             # Swift conventions, file organization, patterns
├── development-roadmap.md        # Phases, milestones, timeline, progress
├── project-changelog.md          # Version history, features, fixes, breaking changes
├── deployment-guide.md           # Build, release, TestFlight, App Store process
└── design-guidelines.md          # UI/UX patterns, SwiftUI components, accessibility
```

---

## Automatic Update Triggers

The responsible agent (typically `docs-manager` or `project-manager`) MUST update documentation when:

### 1. Feature Complete
**Trigger**: Phase marked as complete, all tests passing, code reviewed

**Update**:
- `development-roadmap.md`: Mark phase complete, update progress %
- `project-changelog.md`: Add feature entry with version, description
- `system-architecture.md`: Document new components, update diagrams if needed
- `code-standards.md`: Add new patterns if feature introduces conventions

**Example**:
```markdown
# Changelog Update
## [1.2.0] - 2026-01-31
### Added
- User authentication with biometric support (Face ID/Touch ID)
- Secure token storage in Keychain
- Automatic session refresh on app launch
```

---

### 2. Milestone Reached
**Trigger**: Major deliverable complete (e.g., MVP, Beta, v1.0)

**Update**:
- `development-roadmap.md`: Mark milestone complete, update success metrics
- `project-changelog.md`: Create release section with summary
- `project-overview.md`: Update status from "In Development" to "In Beta"
- `deployment-guide.md`: Add version-specific deployment notes

**Example**:
```markdown
# Roadmap Update
## Phase 2: Core Features ✅ Complete
- Status: Complete (100%)
- Completed: 2026-01-31
- Milestones:
  - [x] User authentication
  - [x] Profile management
  - [x] Data synchronization
```

---

### 3. Bug Fix
**Trigger**: Critical or high-priority bug resolved

**Update**:
- `project-changelog.md`: Add fix entry under [Unreleased] or version section
- `development-roadmap.md`: Update known issues list (remove fixed item)

**Severity Levels**:
- **Critical**: Security, data loss, crashes (document immediately)
- **High**: Major functionality broken (document in fix PR)
- **Medium**: Minor issues (batch in weekly changelog update)
- **Low**: Cosmetic issues (optional documentation)

**Example**:
```markdown
## [1.2.1] - 2026-02-01
### Fixed
- **Critical**: Fixed memory leak in image cache causing app crashes (Issue #234)
- **High**: Resolved race condition in auth token refresh
```

---

### 4. Security Patch
**Trigger**: Security vulnerability fixed or dependency updated for security

**Update**:
- `project-changelog.md`: Add security section with CVE if applicable
- `deployment-guide.md`: Update minimum required versions
- `system-architecture.md`: Document security improvements

**Example**:
```markdown
## [1.2.2] - 2026-02-02
### Security
- Updated Alamofire to 5.9.1 to patch CVE-2024-XXXX
- Implemented certificate pinning for API endpoints
- Enhanced Keychain access controls with kSecAttrAccessibleWhenUnlockedThisDeviceOnly
```

---

### 5. Architecture Change
**Trigger**: Refactoring, pattern migration, dependency changes

**Update**:
- `system-architecture.md`: Update component diagrams, data flow
- `code-standards.md`: Document new patterns, deprecate old ones
- `project-changelog.md`: Note breaking changes if any

**Example**:
```markdown
# Architecture Update
## Data Layer
Migrated from singleton pattern to dependency injection using protocol-based services.

Before:
- NetworkManager.shared (global singleton)

After:
- NetworkProviding protocol
- DefaultNetworkService implementation
- Injected via ViewModels and UseCases
```

---

### 6. External Dependency Updates
**Trigger**: Major version bump of Swift Package Manager dependencies

**Update**:
- `project-changelog.md`: List updated packages with versions
- `deployment-guide.md`: Note new minimum iOS version if required
- `system-architecture.md`: Update if dependency changes architecture

**Example**:
```markdown
## [1.3.0] - 2026-02-10
### Changed
- Updated SwiftUI to iOS 17.0 minimum (from iOS 16.0)
- Migrated to Swift 6.0 strict concurrency
- Updated dependencies:
  - Alamofire 5.8 → 5.9
  - Kingfisher 7.10 → 7.11
```

---

### 7. Breaking Changes
**Trigger**: API changes that require migration for existing users

**Update**:
- `project-changelog.md`: Breaking changes section with migration guide
- `development-roadmap.md`: Update deprecation timeline
- `deployment-guide.md`: Add version-specific migration steps

**Example**:
```markdown
### Breaking Changes
- Renamed `UserSession` to `AuthenticationSession`
- Removed deprecated `login(username:password:)`, use `authenticate(credentials:)` instead

**Migration Guide**:
```swift
// Before
UserSession.shared.login(username: "user", password: "pass")

// After
let credentials = Credentials(username: "user", password: "pass")
try await authService.authenticate(credentials: credentials)
```

---

## Update Protocol

### Step 1: Read Current State
Before making updates, read relevant documentation files:
```
Read:
- docs/development-roadmap.md
- docs/project-changelog.md
- docs/system-architecture.md
```

Verify:
- Current version number
- Latest changelog entry
- Roadmap phase status
- Known issues list

---

### Step 2: Update Content
Make updates following these rules:

**Version Numbers**:
- Use semantic versioning: MAJOR.MINOR.PATCH
- Increment MAJOR for breaking changes
- Increment MINOR for new features
- Increment PATCH for bug fixes

**Dates**:
- Use ISO format: YYYY-MM-DD
- Mark unreleased changes as [Unreleased]

**Formatting**:
- Keep consistent markdown structure
- Use checkboxes [ ] [x] for roadmap tasks
- Use ### headers for version sections in changelog

**Linking**:
- Link issue numbers: `(Issue #234)`
- Link PRs: `(PR #567)`
- Link related docs: `See [Architecture](./system-architecture.md)`

---

### Step 3: Verify Accuracy
After updates, validate:

**Cross-References**:
- Version numbers match across docs
- Dates are consistent
- Links resolve correctly
- Phase completion matches actual status

**Completeness**:
- All trigger criteria addressed
- Breaking changes documented with migration
- Security updates flagged appropriately

**Clarity**:
- Descriptions are actionable
- Technical details sufficient for developers
- User-facing changes clear for stakeholders

---

### Step 4: Align with Implementation
Ensure documentation reflects actual code state:

**Code Review**:
- Features described actually exist in codebase
- Deprecated items removed from code
- Version numbers match Info.plist

**Testing**:
- Documented features have test coverage
- Breaking changes have migration tests
- Examples in docs are runnable

**Deployment**:
- Deployment steps tested in staging
- Version requirements verified
- Dependencies list matches Package.swift

---

## Responsibility Assignment

### docs-manager Agent
Primary owner of documentation updates. Invoked after:
- Major feature completion
- Milestone achievements
- Architecture changes
- Quarterly roadmap reviews

### project-manager Agent
Strategic documentation oversight. Invoked for:
- Roadmap phase planning
- Milestone definition
- Scope changes
- Stakeholder communication

### developer Agent
Inline documentation. Responsible for:
- Code comments (/// doc comments)
- README updates for new modules
- Example code in docs
- Migration guides for API changes

### release-manager Agent
Release documentation. Handles:
- Changelog finalization before release
- Version number increments
- Deployment guide updates
- Release notes for App Store

---

## Weekly Review Cadence

Every week, `docs-manager` should:

1. **Review Roadmap**: Update progress percentages
2. **Consolidate Changelog**: Merge unreleased changes into version section if releasing
3. **Audit Links**: Check for broken cross-references
4. **Validate Metrics**: Ensure completion criteria still relevant
5. **Clean Stale Content**: Remove outdated known issues or deprecated notes

---

## Documentation Quality Standards

### Conciseness
- Avoid redundancy across files
- Link to canonical source instead of duplicating
- Use bullet points over paragraphs

### Actionability
- Include code examples for patterns
- Provide step-by-step guides for processes
- List specific version numbers, not "latest"

### Maintainability
- Use relative links for internal docs
- Automate version number updates via scripts if possible
- Keep structure consistent across projects

---

## Example Update Workflow

**Scenario**: Completed user authentication feature

```
1. Read current docs:
   - docs/development-roadmap.md (check Phase 2 status)
   - docs/project-changelog.md (check [Unreleased] section)
   - docs/system-architecture.md (review auth section)

2. Update roadmap:
   - Mark "User Authentication" task as [x] complete
   - Update Phase 2 progress: 80% → 100%

3. Update changelog:
   Under [Unreleased] ### Added:
   - User authentication with biometric support
   - Secure Keychain integration for tokens
   - Auto-refresh for expired sessions

4. Update architecture:
   Add to Components section:
   - AuthenticationService (protocol-based)
   - KeychainStorage (secure persistence)
   - BiometricAuthProvider (Face ID/Touch ID)

5. Verify:
   - Version 1.2.0 referenced consistently
   - Links to code files correct
   - Examples use actual API calls
   - Tests documented in test plan

6. Commit:
   git add docs/
   git commit -m "docs: update for authentication feature completion"
```

---

## Templates

### Changelog Entry Template
```markdown
## [X.Y.Z] - YYYY-MM-DD
### Added
- New feature description

### Changed
- Modified behavior description

### Fixed
- Bug fix description (Issue #XXX)

### Security
- Security improvement description

### Breaking Changes
- Breaking change with migration guide
```

### Roadmap Phase Template
```markdown
## Phase N: Phase Name
- Priority: High/Medium/Low
- Status: Planning / In Progress / Complete
- Progress: X%
- Target: YYYY-MM-DD

### Goals
- [ ] Goal 1
- [ ] Goal 2

### Success Criteria
- Metric 1 achieved
- Metric 2 validated
```

---

## Anti-Patterns to Avoid

❌ **Don't**: Update docs only at release time
✅ **Do**: Update continuously as features complete

❌ **Don't**: Copy-paste code into docs (gets stale)
✅ **Do**: Link to source files or maintain runnable examples

❌ **Don't**: Use vague descriptions ("improved performance")
✅ **Do**: Provide specific metrics ("reduced load time 500ms → 150ms")

❌ **Don't**: Skip breaking changes documentation
✅ **Do**: Always provide migration guide for breaking changes

❌ **Don't**: Let [Unreleased] section grow indefinitely
✅ **Do**: Release regularly and version changes appropriately
