---
name: xcode-build
description: Build, test, and archive iOS projects using xcodebuild command-line tool
version: 1.0.0
languages: [swift, objective-c]
platforms: [ios, macos]
tags: [build, test, archive, ci-cd, xcodebuild]
---

# Xcode Build Skill

Automate iOS/macOS builds, tests, and archives using xcodebuild CLI.

## Core Commands

**Build project:**
```bash
xcodebuild -workspace MyApp.xcworkspace -scheme MyApp -configuration Debug build
```

**Run tests:**
```bash
xcodebuild test -workspace MyApp.xcworkspace -scheme MyApp -destination 'platform=iOS Simulator,name=iPhone 15'
```

**Archive for distribution:**
```bash
xcodebuild archive -workspace MyApp.xcworkspace -scheme MyApp -archivePath ./build/MyApp.xcarchive
```

**Export IPA:**
```bash
xcodebuild -exportArchive -archivePath ./build/MyApp.xcarchive -exportPath ./build -exportOptionsPlist ExportOptions.plist
```

## Quick Troubleshooting

| Error | Fix |
|-------|-----|
| Code signing failed | Check provisioning profile and certificate validity |
| Build failed with 65 | Clean build folder: `xcodebuild clean` |
| Scheme not found | List schemes: `xcodebuild -list` |
| Simulator not found | `xcrun simctl list devices` |

## Configuration Management

- **Debug**: Fast builds, symbols, no optimization
- **Release**: Optimized, stripped, distribution-ready
- Custom configs: Define in project settings → Configurations

## Best Practices

1. Use `-xcbeautify` for readable output: `xcodebuild ... | xcbeautify`
2. Set `CODE_SIGN_IDENTITY` and `PROVISIONING_PROFILE_SPECIFIER` for CI
3. Enable `COMPILER_INDEX_STORE_ENABLE=NO` for faster CI builds
4. Use derived data path: `-derivedDataPath ./DerivedData`

## CI/CD Integration

Most CI systems (GitHub Actions, GitLab CI, Jenkins) use xcodebuild directly or via Fastlane.
See `references/ci-cd-integration.md` for platform-specific examples.

## Reference Files

- `references/build-configurations.md` - Debug vs Release, custom settings
- `references/signing-troubleshooting.md` - Code signing issues
- `references/ci-cd-integration.md` - GitHub Actions, GitLab CI examples
