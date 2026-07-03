# CI/CD Integration

## GitHub Actions

### Basic Build Workflow
```yaml
name: iOS Build
on: [push, pull_request]

jobs:
  build:
    runs-on: macos-14
    steps:
      - uses: actions/checkout@v4

      - name: Select Xcode version
        run: sudo xcode-select -s /Applications/Xcode_15.2.app

      - name: Build
        run: |
          xcodebuild build \
            -workspace MyApp.xcworkspace \
            -scheme MyApp \
            -destination 'platform=iOS Simulator,name=iPhone 15' \
            | xcbeautify
```

### Build + Test + Archive
```yaml
- name: Install xcbeautify
  run: brew install xcbeautify

- name: Run tests
  run: |
    xcodebuild test \
      -workspace MyApp.xcworkspace \
      -scheme MyApp \
      -destination 'platform=iOS Simulator,name=iPhone 15' \
      -resultBundlePath TestResults \
      | xcbeautify

- name: Archive
  run: |
    xcodebuild archive \
      -workspace MyApp.xcworkspace \
      -scheme MyApp \
      -archivePath MyApp.xcarchive \
      CODE_SIGN_IDENTITY="" \
      CODE_SIGNING_REQUIRED=NO \
      CODE_SIGNING_ALLOWED=NO

- name: Upload artifacts
  uses: actions/upload-artifact@v4
  with:
    name: MyApp.xcarchive
    path: MyApp.xcarchive
```

## GitLab CI

```yaml
stages:
  - test
  - build

variables:
  XCODE_VERSION: "15.2"

test:
  stage: test
  tags:
    - macos
  script:
    - xcrun xcodebuild -version
    - xcodebuild test \
        -workspace MyApp.xcworkspace \
        -scheme MyApp \
        -destination 'platform=iOS Simulator,name=iPhone 15' \
        | xcbeautify
  artifacts:
    reports:
      junit: build/reports/junit.xml

build:
  stage: build
  tags:
    - macos
  script:
    - xcodebuild archive \
        -workspace MyApp.xcworkspace \
        -scheme MyApp \
        -archivePath MyApp.xcarchive
  artifacts:
    paths:
      - MyApp.xcarchive
    expire_in: 1 week
```

## Fastlane Integration

**Fastfile:**
```ruby
default_platform(:ios)

platform :ios do
  desc "Run tests"
  lane :test do
    run_tests(
      workspace: "MyApp.xcworkspace",
      scheme: "MyApp",
      devices: ["iPhone 15"]
    )
  end

  desc "Build for testing"
  lane :build do
    build_app(
      workspace: "MyApp.xcworkspace",
      scheme: "MyApp",
      configuration: "Debug",
      skip_archive: true
    )
  end

  desc "Archive and export"
  lane :archive do
    build_app(
      workspace: "MyApp.xcworkspace",
      scheme: "MyApp",
      export_method: "app-store"
    )
  end
end
```

**GitHub Actions with Fastlane:**
```yaml
- name: Install Fastlane
  run: brew install fastlane

- name: Run Fastlane tests
  run: fastlane test

- name: Build and archive
  run: fastlane archive
```

## Performance Optimization

### Caching Dependencies
```yaml
- name: Cache SPM
  uses: actions/cache@v4
  with:
    path: .build
    key: ${{ runner.os }}-spm-${{ hashFiles('**/Package.resolved') }}

- name: Cache DerivedData
  uses: actions/cache@v4
  with:
    path: ~/Library/Developer/Xcode/DerivedData
    key: ${{ runner.os }}-deriveddata-${{ github.sha }}
    restore-keys: |
      ${{ runner.os }}-deriveddata-
```

### Parallel Testing
```bash
xcodebuild test \
  -workspace MyApp.xcworkspace \
  -scheme MyApp \
  -destination 'platform=iOS Simulator,name=iPhone 15' \
  -parallel-testing-enabled YES \
  -maximum-concurrent-test-device-destinations 4
```
