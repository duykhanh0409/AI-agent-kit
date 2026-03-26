---
name: lint
description: Run Android Lint, ktlint, and detekt
---

# Run Lint Checks

Execute static analysis tools on Android codebase.

## Usage
```
/lint [tool]
```

## Tools
- `android` - Android Lint (default)
- `ktlint` - Kotlin style checker
- `detekt` - Kotlin static analysis
- `all` - Run all linters

## Steps

### Android Lint
```bash
./gradlew lint

# Output: app/build/reports/lint-results-debug.html
```

### ktlint
```bash
# Check
./gradlew ktlintCheck

# Auto-fix
./gradlew ktlintFormat
```

### detekt
```bash
./gradlew detekt

# Output: app/build/reports/detekt/
```

## Common Android Lint Issues

| Issue | Severity | Fix |
|-------|----------|-----|
| HardcodedText | Warning | Extract to strings.xml |
| Unused Resources | Warning | Remove or @Keep |
| MissingPermission | Error | Add to AndroidManifest.xml |
| ObsoleteSdkInt | Warning | Remove unnecessary SDK checks |

## Suppressing Warnings

### In Code
```kotlin
@Suppress("DEPRECATION")
fun oldMethod() { }
```

### In build.gradle.kts
```kotlin
android {
    lint {
        disable += "HardcodedText"
        warning += "ObsoleteSdkInt"
        abortOnError = false
    }
}
```

### Baseline
```kotlin
android {
    lint {
        baseline = file("lint-baseline.xml")
    }
}
```
