# Binary Frameworks (XCFramework)

## What is XCFramework?

**XCFramework** packages multiple architectures and platforms into single distributable.

**Supports:**
- iOS (device + simulator)
- macOS
- tvOS
- watchOS
- Catalyst

## Creating XCFramework

### Step 1: Build Framework for Each Platform

```bash
# iOS Device (arm64)
xcodebuild archive \
  -scheme MyFramework \
  -destination "generic/platform=iOS" \
  -archivePath "./build/ios.xcarchive" \
  SKIP_INSTALL=NO \
  BUILD_LIBRARY_FOR_DISTRIBUTION=YES

# iOS Simulator (arm64, x86_64)
xcodebuild archive \
  -scheme MyFramework \
  -destination "generic/platform=iOS Simulator" \
  -archivePath "./build/ios-simulator.xcarchive" \
  SKIP_INSTALL=NO \
  BUILD_LIBRARY_FOR_DISTRIBUTION=YES

# macOS
xcodebuild archive \
  -scheme MyFramework \
  -destination "generic/platform=macOS" \
  -archivePath "./build/macos.xcarchive" \
  SKIP_INSTALL=NO \
  BUILD_LIBRARY_FOR_DISTRIBUTION=YES
```

### Step 2: Create XCFramework

```bash
xcodebuild -create-xcframework \
  -framework "./build/ios.xcarchive/Products/Library/Frameworks/MyFramework.framework" \
  -framework "./build/ios-simulator.xcarchive/Products/Library/Frameworks/MyFramework.framework" \
  -framework "./build/macos.xcarchive/Products/Library/Frameworks/MyFramework.framework" \
  -output "./MyFramework.xcframework"
```

### Step 3: Distribute

**Option 1: Local**
```bash
# Use in SPM
.binaryTarget(
    name: "MyFramework",
    path: "./Frameworks/MyFramework.xcframework"
)
```

**Option 2: Remote (ZIP)**
```bash
# Compress
zip -r MyFramework.xcframework.zip MyFramework.xcframework

# Calculate checksum
swift package compute-checksum MyFramework.xcframework.zip

# Upload to server
# Use in SPM with checksum
```

## Using XCFramework in SPM

### Remote Binary Target

```swift
// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "MyPackage",
    platforms: [.iOS(.v15)],
    products: [
        .library(name: "MyPackage", targets: ["MyPackage"])
    ],
    targets: [
        .binaryTarget(
            name: "FirebaseAnalytics",
            url: "https://example.com/FirebaseAnalytics.xcframework.zip",
            checksum: "6d988afefb998ad5c36..." // SHA256
        ),
        .target(
            name: "MyPackage",
            dependencies: ["FirebaseAnalytics"]
        )
    ]
)
```

### Local Binary Target

```swift
targets: [
    .binaryTarget(
        name: "MyFramework",
        path: "./Frameworks/MyFramework.xcframework"
    ),
    .target(
        name: "MyApp",
        dependencies: ["MyFramework"]
    )
]
```

## Generate Checksum

```bash
swift package compute-checksum MyFramework.xcframework.zip

# Output: 6d988afefb998ad5c36d109a69fd83f5c949b14d78f...
```

## Wrapper Package Pattern

**Use case:** Distribute closed-source framework via SPM

**Structure:**
```
MyFrameworkSPM/
├── Package.swift
├── Sources/
│   └── MyFrameworkWrapper/
│       └── MyFrameworkWrapper.swift  # Empty file
└── MyFramework.xcframework/
    ├── Info.plist
    ├── ios-arm64/
    ├── ios-arm64_x86_64-simulator/
    └── macos-arm64_x86_64/
```

**Package.swift:**
```swift
// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "MyFrameworkSPM",
    platforms: [.iOS(.v15), .macOS(.v12)],
    products: [
        .library(
            name: "MyFramework",
            targets: ["MyFramework"]
        )
    ],
    targets: [
        .binaryTarget(
            name: "MyFramework",
            path: "MyFramework.xcframework"
        )
    ]
)
```

## Build Settings

### Enable Module Stability
```bash
# In Xcode project build settings:
BUILD_LIBRARY_FOR_DISTRIBUTION = YES
```

**Or via xcodebuild:**
```bash
xcodebuild archive \
  BUILD_LIBRARY_FOR_DISTRIBUTION=YES \
  # ... other flags
```

**Why:** Creates `.swiftinterface` file for Swift version compatibility.

### Skip Install
```bash
SKIP_INSTALL=NO  # Include framework in archive
```

## Versioning XCFrameworks

### Git Tags
```bash
# Tag release
git tag 1.0.0
git push origin 1.0.0

# Use in SPM
.binaryTarget(
    name: "MyFramework",
    url: "https://github.com/user/MyFramework/releases/download/1.0.0/MyFramework.xcframework.zip",
    checksum: "abc123..."
)
```

### GitHub Releases
1. Create release: `v1.0.0`
2. Upload `MyFramework.xcframework.zip`
3. Copy download URL
4. Use in Package.swift

## Multiple Binary Targets

```swift
let package = Package(
    name: "Firebase",
    products: [
        .library(name: "FirebaseAnalytics", targets: ["FirebaseAnalytics"]),
        .library(name: "FirebaseCrashlytics", targets: ["FirebaseCrashlytics"])
    ],
    targets: [
        .binaryTarget(
            name: "FirebaseAnalytics",
            url: "https://example.com/FirebaseAnalytics.xcframework.zip",
            checksum: "abc..."
        ),
        .binaryTarget(
            name: "FirebaseCrashlytics",
            url: "https://example.com/FirebaseCrashlytics.xcframework.zip",
            checksum: "def..."
        )
    ]
)
```

## XCFramework Structure

```
MyFramework.xcframework/
├── Info.plist                      # Framework metadata
├── ios-arm64/                      # iOS device
│   └── MyFramework.framework/
├── ios-arm64_x86_64-simulator/     # iOS simulator
│   └── MyFramework.framework/
└── macos-arm64_x86_64/             # macOS universal
    └── MyFramework.framework/
```

**Info.plist:**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "...">
<plist version="1.0">
<dict>
    <key>AvailableLibraries</key>
    <array>
        <dict>
            <key>LibraryIdentifier</key>
            <string>ios-arm64</string>
            <key>SupportedArchitectures</key>
            <array><string>arm64</string></array>
            <key>SupportedPlatform</key>
            <string>ios</string>
        </dict>
        <!-- ... more platforms ... -->
    </array>
</dict>
</plist>
```

## Automated Build Script

```bash
#!/bin/bash
# build_xcframework.sh

set -e

SCHEME="MyFramework"
OUTPUT="MyFramework.xcframework"

# Clean
rm -rf build
rm -rf "$OUTPUT"

# iOS Device
xcodebuild archive \
  -scheme "$SCHEME" \
  -destination "generic/platform=iOS" \
  -archivePath "build/ios" \
  SKIP_INSTALL=NO \
  BUILD_LIBRARY_FOR_DISTRIBUTION=YES

# iOS Simulator
xcodebuild archive \
  -scheme "$SCHEME" \
  -destination "generic/platform=iOS Simulator" \
  -archivePath "build/ios-simulator" \
  SKIP_INSTALL=NO \
  BUILD_LIBRARY_FOR_DISTRIBUTION=YES

# Create XCFramework
xcodebuild -create-xcframework \
  -framework "build/ios.xcarchive/Products/Library/Frameworks/$SCHEME.framework" \
  -framework "build/ios-simulator.xcarchive/Products/Library/Frameworks/$SCHEME.framework" \
  -output "$OUTPUT"

# Package
zip -r "$OUTPUT.zip" "$OUTPUT"

# Checksum
swift package compute-checksum "$OUTPUT.zip"

echo "✅ XCFramework created: $OUTPUT.zip"
```

## Privacy Manifest (iOS 17+)

**PrivacyInfo.xcprivacy** in XCFramework:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "...">
<plist version="1.0">
<dict>
    <key>NSPrivacyTracking</key>
    <false/>
    <key>NSPrivacyCollectedDataTypes</key>
    <array>
        <!-- Declare data collection -->
    </array>
    <key>NSPrivacyTrackingDomains</key>
    <array>
        <!-- Declare tracking domains -->
    </array>
</dict>
</plist>
```

## Troubleshooting

### "Module compiled with Swift X.Y cannot be imported by Swift A.B"

**Fix:** Enable `BUILD_LIBRARY_FOR_DISTRIBUTION=YES`

### "Missing required architecture"

**Fix:** Build for all needed architectures (arm64, x86_64)

### "Could not find module for target"

**Fix:** Ensure Info.plist in XCFramework lists all platforms

### Checksum Mismatch

**Fix:**
1. Re-download ZIP
2. Recalculate checksum
3. Update Package.swift

## Best Practices

1. **Always use BUILD_LIBRARY_FOR_DISTRIBUTION** for public frameworks
2. **Version with Git tags** for easy tracking
3. **Document required permissions** (privacy manifest)
4. **Test on all platforms** before release
5. **Provide sample project** showing integration
6. **Use semantic versioning** (1.0.0, 1.1.0, 2.0.0)
7. **Include debugging symbols** for crash reports
8. **Compress before uploading** (smaller downloads)
9. **Host on reliable CDN** for remote targets
10. **Update checksums** when re-uploading
