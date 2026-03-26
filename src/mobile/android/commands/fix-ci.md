---
name: fix-ci
description: Fix CI/CD pipeline failures for Android
---

# Fix CI/CD Issues

Diagnose and fix GitHub Actions, GitLab CI, or other CI pipeline failures.

## Usage
```
/fix-ci [platform]
```

## Platforms
- `github` - GitHub Actions
- `gitlab` - GitLab CI
- `bitrise` - Bitrise
- `auto` - Auto-detect from project

## Common CI Failures

### 1. Out of Memory

**Symptoms:**
```
Gradle build daemon disappeared unexpectedly
Java heap space
```

**Fix (GitHub Actions):**
```yaml
env:
  GRADLE_OPTS: -Xmx4g -XX:MaxMetaspaceSize=512m
```

### 2. SDK License Agreement

**Symptoms:**
```
License for package Android SDK not accepted
```

**Fix:**
```yaml
- name: Accept licenses
  run: yes | sdkmanager --licenses
```

### 3. Emulator Timeout

**Symptoms:**
```
Device not ready after 300 seconds
```

**Fix:**
```yaml
- name: Start emulator
  uses: reactivecircus/android-emulator-runner@v2
  with:
    api-level: 34
    arch: x86_64
    script: ./gradlew connectedAndroidTest
```

### 4. Signing Secrets

**Symptoms:**
```
Cannot find signing config
```

**Fix:**
1. Add secrets in repository settings
2. Decode base64 keystore in workflow
```yaml
- name: Decode keystore
  run: echo ${{ secrets.KEYSTORE_BASE64 }} | base64 --decode > keystore.jks
```

## GitHub Actions Template

```yaml
name: Android CI

on: [push, pull_request]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with:
          java-version: '17'
          distribution: 'temurin'
      - name: Setup Gradle
        uses: gradle/gradle-build-action@v2
      - name: Build
        run: ./gradlew build
      - name: Test
        run: ./gradlew test
```

## Debug Tips

```bash
# Run same commands as CI locally
./gradlew build --stacktrace --info

# Check environment differences
env | grep -E "(JAVA|ANDROID|GRADLE)"
```
