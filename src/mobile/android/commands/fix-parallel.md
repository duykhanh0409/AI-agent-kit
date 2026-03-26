---
name: fix-parallel
description: Fix multiple Android issues in parallel
---

# Parallel Fix

Address multiple issues simultaneously across different areas.

## Usage
```
/fix-parallel
```

## Parallel Tracks

### Track 1: Build Issues
```bash
./gradlew clean assembleDebug --stacktrace
```

### Track 2: Code Quality
```bash
./gradlew ktlintFormat detekt
```

### Track 3: Tests
```bash
./gradlew test --continue
```

### Track 4: Dependencies
```bash
./gradlew dependencyUpdates
```

## Agent Delegation

Spawn multiple agents:
1. `gradle-doctor` - Build/dependency issues
2. `tester` - Test failures
3. `developer` - Code fixes

## Merge Strategy

1. Each track produces fix recommendations
2. Review for conflicts
3. Apply non-conflicting fixes
4. Sequence conflicting fixes

## Use When

- Multiple unrelated issues
- CI failing on multiple checks
- Large codebase with isolated problems
- Time-critical fixes needed
