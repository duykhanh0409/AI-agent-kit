# Build Configurations

## Debug vs Release

### Debug Configuration
```bash
xcodebuild -configuration Debug \
  -workspace MyApp.xcworkspace \
  -scheme MyApp \
  SWIFT_OPTIMIZATION_LEVEL="-Onone" \
  SWIFT_COMPILATION_MODE="singlefile"
```

**Characteristics:**
- No optimization (`-Onone`)
- Full debug symbols
- Assertions enabled
- Faster compilation
- Larger binary size

### Release Configuration
```bash
xcodebuild -configuration Release \
  -workspace MyApp.xcworkspace \
  -scheme MyApp \
  SWIFT_OPTIMIZATION_LEVEL="-O" \
  SWIFT_COMPILATION_MODE="wholemodule"
```

**Characteristics:**
- Whole module optimization (`-O`)
- Stripped symbols
- Assertions disabled
- Slower compilation
- Smaller binary size

## Custom Configurations

Create custom configs (e.g., Staging, Beta) in Xcode project settings:
1. Project → Info → Configurations → + Duplicate "Release"
2. Rename to "Staging"

### Using Custom Configs
```bash
xcodebuild -configuration Staging -workspace MyApp.xcworkspace -scheme MyApp
```

## Preprocessor Macros

### Define in Build Settings
```
DEBUG_CONFIGURATION
STAGING_API_URL="https://staging.api.example.com"
```

### Conditional Compilation
```swift
#if DEBUG_CONFIGURATION
print("Running in debug mode")
let apiURL = "https://dev.api.example.com"
#elseif STAGING
let apiURL = "https://staging.api.example.com"
#else
let apiURL = "https://api.example.com"
#endif
```

### Via Command Line
```bash
xcodebuild GCC_PREPROCESSOR_DEFINITIONS='CUSTOM_FLAG=1 $GCC_PREPROCESSOR_DEFINITIONS'
```

## Build Settings Overrides

```bash
xcodebuild \
  CODE_SIGN_IDENTITY="iPhone Distribution" \
  PROVISIONING_PROFILE_SPECIFIER="MyApp Production" \
  DEVELOPMENT_TEAM="ABC123DEF4" \
  PRODUCT_BUNDLE_IDENTIFIER="com.example.myapp" \
  MARKETING_VERSION="1.2.0" \
  CURRENT_PROJECT_VERSION="42"
```

## Configuration Files (.xcconfig)

**Debug.xcconfig:**
```
SWIFT_OPTIMIZATION_LEVEL = -Onone
API_BASE_URL = https:/\/dev.api.example.com
```

**Release.xcconfig:**
```
SWIFT_OPTIMIZATION_LEVEL = -O
API_BASE_URL = https:/\/api.example.com
```

**Apply in Xcode:** Project → Info → Configurations → select .xcconfig file
