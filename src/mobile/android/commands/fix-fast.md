---
name: fix-fast
description: Quick fix for simple Android issues
---

# Quick Fix

Fast resolution for simple build/test/lint issues.

## Usage
```
/fix-fast
```

## Auto-Fix Sequence

1. **Clean Build Cache**
   ```bash
   ./gradlew clean
   ```

2. **Invalidate Caches**
   ```bash
   rm -rf ~/.gradle/caches/
   rm -rf .gradle/
   ```

3. **Sync Dependencies**
   ```bash
   ./gradlew --refresh-dependencies
   ```

4. **Format Code**
   ```bash
   ./gradlew ktlintFormat
   ```

5. **Rebuild**
   ```bash
   ./gradlew assembleDebug
   ```

## Common Quick Fixes

| Issue | Command |
|-------|---------|
| Unresolved reference | `./gradlew --refresh-dependencies` |
| Resource not found | `./gradlew clean assembleDebug` |
| ktlint error | `./gradlew ktlintFormat` |
| Cache corruption | `rm -rf .gradle/ && ./gradlew build` |

## When to Use

- Simple compilation errors
- Stale cache issues
- Code style violations
- After pulling new changes

## When NOT to Use

- Complex dependency conflicts → `/fix`
- Architecture issues → `planner`
- Security vulnerabilities → `/fix-hard`
