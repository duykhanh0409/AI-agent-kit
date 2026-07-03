# SPM Migration Guide

## Why Migrate?

**SPM Advantages:**
- Native Xcode integration (no third-party tool)
- Faster dependency resolution
- Better Xcode project structure
- Apple's recommended approach
- No Ruby dependency
- Cross-platform (iOS, macOS, Linux)

**When to Stay with CocoaPods:**
- Pod not available in SPM
- Complex custom build configurations
- Tight deadline (migration takes time)

## Pre-Migration Checklist

1. **Check SPM availability** for all pods
2. **Update Xcode** to latest version
3. **Create git branch** for migration
4. **Document current versions** (from Podfile.lock)
5. **Ensure project builds** successfully

## Step-by-Step Migration

### 1. Identify SPM Equivalents

**Check pod availability:**
- Visit pod's GitHub repository
- Look for Package.swift
- Check Swift Package Index: https://swiftpackageindex.com

**Common pods with SPM support:**
- Alamofire ✅
- SwiftyJSON ✅
- Kingfisher ✅
- SnapKit ✅
- Moya ✅
- RxSwift ✅

**Pods without SPM (need alternatives):**
- Some Firebase modules (use official SPM)
- Legacy Objective-C-only pods

### 2. Document Current Dependencies

```bash
# From Podfile.lock
cat Podfile.lock

# Example output:
# Alamofire (5.8.1)
# SwiftyJSON (5.0.1)
```

**Create migration table:**
| Pod | Version | SPM URL | Status |
|-----|---------|---------|--------|
| Alamofire | 5.8.1 | github.com/Alamofire/Alamofire | ✅ |
| SwiftyJSON | 5.0.1 | github.com/SwiftyJSON/SwiftyJSON | ✅ |

### 3. Remove CocoaPods

```bash
# Deintegrate (removes CocoaPods from Xcode project)
pod deintegrate

# Delete files
rm -rf Pods/
rm -rf Podfile
rm -rf Podfile.lock
rm -rf MyApp.xcworkspace

# If using .gitignore:
# Remove CocoaPods entries
```

**Git commit:**
```bash
git add .
git commit -m "Remove CocoaPods integration"
```

### 4. Add SPM Dependencies

**In Xcode:**

1. Open `.xcodeproj` (not workspace anymore)
2. File → Add Package Dependencies
3. Enter repository URL
4. Select version (match Podfile.lock version)
5. Add to target(s)
6. Repeat for each dependency

**Example URLs:**
```
https://github.com/Alamofire/Alamofire
https://github.com/SwiftyJSON/SwiftyJSON
https://github.com/onevcat/Kingfisher
https://github.com/SnapKit/SnapKit
```

**Version selection:**
- "Up to Next Major Version" (recommended)
- "Up to Next Minor Version" (conservative)
- "Exact Version" (pin specific version)

### 5. Update Imports (if needed)

**Usually no change needed:**
```swift
// Before (CocoaPods)
import Alamofire

// After (SPM)
import Alamofire  // Same!
```

**Exceptions (Firebase):**
```swift
// Before (CocoaPods)
import Firebase

// After (SPM)
import FirebaseCore
import FirebaseAnalytics
```

### 6. Fix Build Settings

**Remove CocoaPods references:**

1. Build Settings → Framework Search Paths
   - Remove `$(inherited)` if it points to Pods/
2. Build Phases
   - Remove "Check Pods Manifest.lock"
   - Remove "Embed Pods Frameworks"
3. Other Linker Flags
   - Remove `-l"Pods-MyApp"`

### 7. Update CI/CD

**GitHub Actions:**
```yaml
# Before (CocoaPods)
# - name: Install CocoaPods
#   run: pod install

# After (SPM) - No action needed!
# Xcode automatically resolves packages
- name: Build
  run: xcodebuild -scheme MyApp build
```

**GitLab CI:**
```yaml
# Before
# before_script:
#   - pod install

# After - remove pod install
before_script:
  - xcodebuild -resolvePackageDependencies
```

### 8. Update .gitignore

```gitignore
# Remove CocoaPods
# Pods/
# Podfile.lock

# Add SPM (Xcode manages Package.resolved in project)
# No additional .gitignore entries needed
```

### 9. Test Thoroughly

```bash
# Clean build
rm -rf ~/Library/Developer/Xcode/DerivedData

# Build
xcodebuild -scheme MyApp -destination 'platform=iOS Simulator,name=iPhone 15' build

# Test
xcodebuild test -scheme MyApp -destination 'platform=iOS Simulator,name=iPhone 15'
```

## Firebase Migration

**Special case:** Firebase has official SPM support.

### Remove CocoaPods Firebase
```ruby
# Podfile (before)
pod 'Firebase/Analytics'
pod 'Firebase/Crashlytics'
pod 'Firebase/RemoteConfig'
```

### Add SPM Firebase

**URLs:**
```
https://github.com/firebase/firebase-ios-sdk
```

**Select products:**
- FirebaseAnalytics
- FirebaseCrashlytics
- FirebaseRemoteConfig

**Update imports:**
```swift
// Before
import Firebase

// After
import FirebaseCore
import FirebaseAnalytics
import FirebaseCrashlytics
```

**Update initialization:**
```swift
// Before
FirebaseApp.configure()

// After (same)
FirebaseApp.configure()
```

## Hybrid Approach (Gradual Migration)

**Keep both temporarily:**

```ruby
# Podfile (pods not yet migrated)
source 'https://cdn.cocoapods.org/'
platform :ios, '15.0'
use_frameworks!

target 'MyApp' do
  pod 'LegacyPod', '1.0.0'  # Not available in SPM
end
```

**In Xcode:**
- Add SPM packages for available pods
- Keep CocoaPods for unavailable pods
- Migrate gradually

**Note:** Project will have both `.xcworkspace` (CocoaPods) and SPM packages.

## Troubleshooting Migration

### "Package resolution failed"

**Fix:**
```bash
# Clear SPM cache
rm -rf ~/Library/Caches/org.swift.swiftpm/

# In Xcode
File → Packages → Reset Package Caches
```

### "Duplicate symbol"

**Cause:** Both CocoaPods and SPM version linked

**Fix:**
- Remove CocoaPods version completely
- Or remove SPM package

### Missing module

**Fix:**
- Verify package added to correct target
- Check Framework Search Paths
- Clean and rebuild

## Performance Comparison

| Metric | CocoaPods | SPM |
|--------|-----------|-----|
| Initial setup | ~30 sec | ~10 sec |
| Clean build | ~2 min | ~1.5 min |
| Incremental build | ~10 sec | ~8 sec |
| Xcode integration | External | Native |

## Migration Checklist

- [ ] Create migration branch
- [ ] Document current pod versions
- [ ] Verify SPM availability for all pods
- [ ] Run `pod deintegrate`
- [ ] Delete Pods/, Podfile, .xcworkspace
- [ ] Open .xcodeproj in Xcode
- [ ] Add SPM packages
- [ ] Verify imports
- [ ] Clean build settings
- [ ] Update CI/CD scripts
- [ ] Update .gitignore
- [ ] Test app thoroughly
- [ ] Update documentation
- [ ] Merge migration branch

## Post-Migration

**Benefits you'll see:**
- Faster dependency resolution
- No more `pod install` step
- Better Xcode integration
- Smaller repository (no Pods/ folder)
- Faster CI/CD builds

**Commit to git:**
```bash
git add .
git commit -m "Migrate from CocoaPods to SPM"
git push origin feature/spm-migration
```

## Rollback Plan

**If migration fails:**
```bash
# Revert git changes
git checkout main
git branch -D feature/spm-migration

# Reinstall CocoaPods
pod install
```

## Resources

- Swift Package Index: https://swiftpackageindex.com
- Apple SPM Docs: https://swift.org/package-manager/
- Firebase SPM: https://github.com/firebase/firebase-ios-sdk
