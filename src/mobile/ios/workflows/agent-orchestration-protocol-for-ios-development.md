# Agent Orchestration Protocol for iOS Development

## Delegation Context (MANDATORY)

When spawning subagents via Task tool, **ALWAYS** include in prompt:

1. **Work Context Path**: Git root of PRIMARY files being worked on
2. **Reports Path**: `{work_context}/plans/reports/` for that project
3. **Plans Path**: `{work_context}/plans/` for that project

**Example:**
```
Task prompt: "Implement user authentication.
Work context: /Users/Leo/MyiOSApp
Reports: /Users/Leo/MyiOSApp/plans/reports/
Plans: /Users/Leo/MyiOSApp/plans/"
```

**Rule**: If CWD differs from work context (editing files in different project), use **work context paths**, not CWD paths.

---

## Orchestration Patterns

### Sequential Chaining
Chain subagents when tasks have dependencies. Each agent completes fully before next begins.

#### Pattern 1: Planning → Implementation → Testing → Review
**Use for**: Feature development with quality gates

```
planner (create phases)
    ↓
developer (implement code)
    ↓
tester (verify with tests)
    ↓
code-reviewer (validate quality)
```

**Context Passing**:
- planner outputs: Phase files in plans directory
- developer inputs: Phase file path, reads implementation steps
- developer outputs: Modified source files
- tester inputs: Changed files list, test requirements
- tester outputs: Test results, coverage report
- code-reviewer inputs: Changed files, test report, checklist path

**Example Delegation**:
```
1. Task planner: "Create implementation plan for user profile feature"
2. Wait for plan completion
3. Task developer: "Implement phase-01-user-model.md from plans/260131-1400-user-profile/"
4. Wait for implementation
5. Task tester: "Test UserModel and UserViewModel with 70%+ coverage"
6. Wait for tests
7. Task code-reviewer: "Review using checklist at src/rules/code-review-checklist-for-ios-pull-requests.md"
```

---

#### Pattern 2: Research → Design → Code → Documentation
**Use for**: New system components requiring investigation

```
researcher (technical research)
    ↓
planner (architecture design)
    ↓
developer (implementation)
    ↓
docs-manager (documentation)
```

**Example**:
- Research Core Data vs Realm for persistence
- Design data layer architecture based on findings
- Implement chosen solution
- Update architecture docs

---

### Parallel Execution
Spawn multiple subagents simultaneously for independent tasks. Ensure no file conflicts.

#### Pattern 1: Independent Components
**Use for**: Separate features with no shared files

```
developer (UserProfile)  |  developer (Settings)  |  developer (Analytics)
        ↓                      |           ↓                   |          ↓
UserProfileView.swift          |  SettingsView.swift          | AnalyticsService.swift
UserViewModel.swift            |  SettingsViewModel.swift     | EventTracker.swift
```

**Coordination**:
- Each agent owns distinct file set
- No shared dependencies between implementations
- Merge after all complete

---

#### Pattern 2: Code + Tests + Docs in Parallel
**Use for**: When components are stable, can document/test alongside code

```
developer          |  tester                    |  docs-manager
     ↓                   |       ↓                        |       ↓
Implement feature        |  Write tests for interface     |  Update architecture.md
```

**Prerequisites**:
- Public API interface defined upfront
- Test requirements specified
- No breaking changes expected

**Warning**: Only use when interfaces are stable. Changes to implementation may invalidate parallel tests.

---

#### Pattern 3: Cross-Platform Development
**Use for**: iOS + watchOS/macOS companion apps

```
developer (iOS)    |  developer (watchOS)  |  developer (macOS)
        ↓                |           ↓                 |          ↓
iOS/Views/               |  watchOS/Views/             | macOS/Views/
iOS/ViewModels/          |  watchOS/ViewModels/        | macOS/ViewModels/
```

**Shared Code**:
- Place shared logic in Shared/ directory
- Implement shared code first sequentially
- Then parallelize platform-specific UI

---

#### Pattern 4: Unit + UI Tests in Parallel
**Use for**: Testing different layers simultaneously

```
tester (Unit Tests)      |  tester (UI Tests)
        ↓                     |          ↓
Tests/Unit/                  |  Tests/UI/
ModelTests.swift             |  LoginFlowUITests.swift
ServiceTests.swift           |  ProfileUITests.swift
```

**Requirements**:
- No test interdependencies
- Separate test targets if possible
- Clear separation of concerns

---

## Agent Selection Guide

### Planning & Architecture
- **planner**: Create implementation plans, phase breakdown, architecture decisions
- **researcher**: Investigate APIs, frameworks, best practices, performance optimization

### Implementation
- **developer**: Core logic, services, ViewModels, data models
- **ui-builder**: SwiftUI views, UIKit interfaces, custom UI components, animations
- **build-doctor**: Fix build errors, resolve dependencies, configure Xcode settings

### Quality Assurance
- **tester**: Write XCTest unit tests, XCUITest UI tests, integration tests
- **code-reviewer**: Code review using checklist, architecture validation
- **debugger**: Diagnose crashes, memory leaks, performance issues

### Operations
- **release-manager**: Version bumps, Fastlane automation, TestFlight/App Store deployment
- **docs-manager**: Update README, architecture docs, changelog, roadmap

---

## Coordination Rules

### File Ownership
- Each phase MUST declare exclusive file ownership
- Parallel phases CANNOT share file ownership
- Validate no conflicts before spawning parallel agents

### Dependency Management
- Sequential tasks: Use previous agent's output as input
- Parallel tasks: Work on independent file sets only
- Shared dependencies: Implement sequentially first

### Merge Strategy
- Plan integration points before parallel execution
- Use feature branches for parallel work
- Merge sequentially: tests → code → docs

### Conflict Prevention
- Define clear API boundaries between components
- Use protocols for loose coupling
- Avoid global state modifications

---

## Communication Patterns

### Status Updates
Agents report completion with:
- Files modified (absolute paths, line counts)
- Tasks completed from phase checklist
- Test results (pass/fail, coverage)
- Issues encountered
- Next steps or blocked dependencies

### Error Handling
If agent encounters blocking issue:
1. STOP execution immediately
2. Report conflict/blocker with details
3. Wait for resolution before proceeding
4. Do NOT attempt workarounds that violate file ownership

### Context Preservation
Pass between agents:
- Plan directory path
- Phase file name
- Relevant documentation paths
- Test requirements
- Success criteria

---

## Example Workflows

### Simple Feature (Sequential)
```
User Request: "Add dark mode support"

1. Task planner:
   "Create plan for dark mode support.
    Work context: /Users/Leo/MyApp
    Reports: /Users/Leo/MyApp/plans/reports/
    Plans: /Users/Leo/MyApp/plans/"

2. Read plan output, identify phases

3. Task developer:
   "Implement phase-01-color-assets.md.
    Work context: /Users/Leo/MyApp"

4. Task tester:
   "Test dark mode switching with UI tests.
    Work context: /Users/Leo/MyApp"

5. Task code-reviewer:
   "Review changes using checklist.
    Work context: /Users/Leo/MyApp"
```

---

### Complex Feature (Parallel)
```
User Request: "Build social sharing feature"

1. Task planner: Create plan with 4 phases
   - Phase 1: Share models (sequential)
   - Phase 2: ShareService (sequential)
   - Phase 3: UI components (3 parallel tasks)
   - Phase 4: Tests (parallel)

2. Implement Phase 1 & 2 sequentially

3. Parallel Phase 3:
   Task developer #1: ShareButton component
   Task developer #2: ShareSheet UI
   Task developer #3: ActivityViewController wrapper

4. Parallel Phase 4:
   Task tester #1: Unit tests for ShareService
   Task tester #2: UI tests for sharing flows

5. Sequential review:
   Task code-reviewer: Review all changes
```

---

## Best Practices

1. **Always pass work context** - Don't rely on CWD
2. **Verify file ownership** - Check phase files before parallel execution
3. **Chain dependencies** - Sequential for dependent tasks
4. **Parallelize independent work** - Speed up when safe
5. **Clear interfaces** - Define protocols before parallel implementation
6. **Report thoroughly** - Include all relevant paths and results
7. **Stop on conflicts** - Never proceed with file ownership violations
