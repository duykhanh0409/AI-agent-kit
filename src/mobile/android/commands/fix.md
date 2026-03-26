---
name: fix
description: Fix Android build errors, test failures, or lint issues
---

# Fix Android Issues

Diagnose and resolve build errors, test failures, or lint issues.

## Usage
```
/fix [type]
```

## Types
- `build` - Build/compilation errors
- `test` - Test failures
- `lint` - Lint violations
- `dependency` - Dependency conflicts

## Workflow

### 1. Identify Issue Type
- Parse error message
- Locate file and line number
- Determine error category

### 2. Build Errors

**Compilation Error**
```
e: file.kt:42: Unresolved reference: foo
```
→ Check imports, add missing dependency, or fix typo

**Resource Error**
```
AAPT: error: resource not found
```
→ Create missing resource or fix reference

**Signing Error**
```
Execution failed for task ':app:signRelease'
```
→ Check keystore path and credentials

### 3. Test Failures

```bash
# Re-run failed tests
./gradlew test --tests "FailedTestClass" --info

# Get stack trace
./gradlew test --stacktrace
```

### 4. Dependency Conflicts

```bash
# Show dependency tree
./gradlew dependencies --configuration releaseRuntimeClasspath

# Force version
configurations.all {
    resolutionStrategy {
        force("com.example:lib:1.0.0")
    }
}
```

### 5. Lint Issues

```bash
# Auto-fix ktlint
./gradlew ktlintFormat

# View Android lint report
open app/build/reports/lint-results-debug.html
```

## Common Fixes

| Error | Solution |
|-------|----------|
| Duplicate class | Exclude transitive dependency |
| Missing SDK | Install via SDK Manager |
| Java version | Set JAVA_HOME |
| Gradle version | Update wrapper |
