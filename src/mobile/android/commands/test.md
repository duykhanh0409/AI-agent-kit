---
name: test
description: Run Android unit and instrumented tests
---

# Run Android Tests

Execute unit tests and/or instrumented tests.

## Usage
```
/test [type] [module]
```

## Types
- `unit` - JUnit tests (fast, JVM)
- `connected` - Instrumented tests (requires device/emulator)
- `all` - Both unit and connected tests

## Steps

1. **Unit Tests**
   ```bash
   # All modules
   ./gradlew test

   # Specific module
   ./gradlew :app:testDebugUnitTest

   # With coverage
   ./gradlew testDebugUnitTestCoverage
   ```

2. **Connected Tests**
   ```bash
   # Requires running emulator or connected device
   ./gradlew connectedAndroidTest
   ```

3. **Analyze Results**
   - HTML report: `app/build/reports/tests/`
   - JUnit XML: `app/build/test-results/`

## Test Filtering

```bash
# Single test class
./gradlew test --tests "com.example.UserViewModelTest"

# Single test method
./gradlew test --tests "*UserViewModelTest.loadUsers*"
```

## Coverage

```bash
# Generate Jacoco report
./gradlew jacocoTestReport

# Report location
app/build/reports/jacoco/
```
