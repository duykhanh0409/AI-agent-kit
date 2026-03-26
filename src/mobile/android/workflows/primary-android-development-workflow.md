# Primary Android Development Workflow

## Overview

This workflow guides feature development from planning through deployment for Android applications.

## Workflow Stages

### 1. Planning Phase

**Owner:** planner agent

1. Analyze requirements and user stories
2. Research technical approaches
3. Design architecture and component interactions
4. Create implementation plan with phases
5. Identify risks and mitigation strategies

**Artifacts:**
- `plans/{date}-{slug}/plan.md`
- `plans/{date}-{slug}/phase-XX-*.md`

### 2. Implementation Phase

**Owner:** developer, compose-ui-builder agents

#### 2.1 Data Layer
1. Define domain models
2. Create repository interfaces
3. Implement data sources (API, Room)
4. Write repository implementations
5. Add Hilt modules

#### 2.2 Business Logic
1. Create Use Cases if needed
2. Implement ViewModels
3. Define UI state and events
4. Handle error scenarios

#### 2.3 UI Layer
1. Create composables (or XML layouts)
2. Implement navigation
3. Add animations/transitions
4. Ensure accessibility

### 3. Testing Phase

**Owner:** tester agent

1. Write unit tests for ViewModels
2. Write unit tests for Use Cases
3. Write integration tests for Repositories
4. Write UI tests for critical flows
5. Verify edge cases

**Commands:**
```bash
./gradlew test
./gradlew connectedAndroidTest
```

### 4. Code Review Phase

**Owner:** Code reviewer

**Checklist:**
- [ ] Architecture adherence
- [ ] Kotlin idioms
- [ ] Null safety
- [ ] Error handling
- [ ] Performance
- [ ] Security
- [ ] Testing coverage
- [ ] Documentation

### 5. QA Phase

1. Manual testing on physical devices
2. Test on different screen sizes
3. Test accessibility with TalkBack
4. Performance profiling
5. Memory leak detection

### 6. Release Phase

**Owner:** play-store-deployer agent

1. Update version code/name
2. Build release AAB
3. Upload to internal track
4. Test with internal testers
5. Promote to closed/open beta
6. Staged rollout to production
7. Monitor crash reports

## Quality Gates

### Before Merge
- [ ] All unit tests pass
- [ ] Code review approved
- [ ] No lint errors
- [ ] Documentation updated

### Before Release
- [ ] QA sign-off
- [ ] Performance benchmarks met
- [ ] Security scan passed
- [ ] Accessibility verified

## Branch Strategy

```
main (production)
├── develop (integration)
│   ├── feature/JIRA-123-user-auth
│   ├── feature/JIRA-456-checkout
│   └── bugfix/JIRA-789-crash-fix
└── release/1.2.0 (stabilization)
```

## Continuous Integration

### On Pull Request
1. Build debug variant
2. Run unit tests
3. Run lint
4. Calculate coverage
5. Post results to PR

### On Merge to Develop
1. Build all variants
2. Run full test suite
3. Upload to internal track
4. Notify team

### On Release Branch
1. Build release AAB
2. Run regression tests
3. Generate changelog
4. Create GitHub release

## Rollback Procedure

1. Halt staged rollout in Play Console
2. Create hotfix branch from release tag
3. Fix critical issue
4. Fast-track review and testing
5. Deploy new version
6. Resume rollout or full release
