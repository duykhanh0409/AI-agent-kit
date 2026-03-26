# CocoaPods Troubleshooting Guide

## Common Errors

### 1. "Unable to find a specification for [Pod]"

**Error:**
```
[!] Unable to find a specification for `Alamofire`
```

**Causes:**
- Specs repo not updated
- Pod name typo
- Pod doesn't exist in repo

**Fixes:**
```bash
# Update specs repo
pod repo update

# Or use CDN (faster)
# Add to Podfile:
source 'https://cdn.cocoapods.org/'

# Clear cache
rm -rf ~/Library/Caches/CocoaPods
pod install --repo-update
```

### 2. "The sandbox is not in sync with the Podfile.lock"

**Error:**
```
[!] The sandbox is not in sync with the Podfile.lock.
Run 'pod install' or update your CocoaPods installation.
```

**Fix:**
```bash
pod install
```

**Cause:** Podfile.lock and Pods/ directory out of sync (usually after git pull)

### 3. Version Conflicts

**Error:**
```
[!] CocoaPods could not find compatible versions for pod "Alamofire":
  In Podfile:
    Moya depends on Alamofire (~> 5.0)
    Alamofire (= 4.9.1)
```

**Fix:**
```ruby
# Update constraint to be compatible
pod 'Alamofire', '~> 5.0'  # Allow 5.x

# Or use exact version that satisfies both
pod 'Alamofire', '5.8.0'
```

### 4. DerivedData Issues

**Symptoms:**
- Build fails after pod install
- Missing frameworks
- Duplicate symbols

**Fix:**
```bash
# Clean DerivedData
rm -rf ~/Library/Developer/Xcode/DerivedData

# Clean build in Xcode
# Product → Clean Build Folder (⇧⌘K)

# Reinstall pods
pod deintegrate
pod install
```

### 5. Workspace vs Project

**Error:**
```
error: Unable to open project 'MyApp.xcodeproj' in workspace 'MyApp.xcworkspace'
```

**Fix:**
- Always open `.xcworkspace` file (not `.xcodeproj`) when using CocoaPods
- Close Xcode before running `pod install`

### 6. CDN Error

**Error:**
```
[!] CDN: trunk URL couldn't be downloaded: https://cdn.cocoapods.org/
```

**Fix:**
```bash
# Check network connection
ping cdn.cocoapods.org

# Use GitHub specs (slower)
# In Podfile:
source 'https://github.com/CocoaPods/Specs.git'

# Clear cache and retry
rm -rf ~/Library/Caches/CocoaPods
pod install --repo-update
```

### 7. "Target has transitive dependencies"

**Error:**
```
[!] The 'MyAppTests' target has transitive dependencies that include statically linked binaries
```

**Fix:**
```ruby
# In Podfile
target 'MyAppTests' do
  inherit! :search_paths  # Don't inherit pods, only search paths
end
```

### 8. Swift Version Mismatch

**Error:**
```
Module compiled with Swift 5.7 cannot be imported by Swift 5.9
```

**Fix:**
```ruby
post_install do |installer|
  installer.pods_project.targets.each do |target|
    target.build_configurations.each do |config|
      config.build_settings['SWIFT_VERSION'] = '5.9'
    end
  end
end
```

### 9. Code Signing Issues

**Error:**
```
Code signing is required for product type 'Framework'
```

**Fix:**
```ruby
post_install do |installer|
  installer.pods_project.targets.each do |target|
    target.build_configurations.each do |config|
      config.build_settings['EXPANDED_CODE_SIGN_IDENTITY'] = ""
      config.build_settings['CODE_SIGNING_REQUIRED'] = "NO"
      config.build_settings['CODE_SIGNING_ALLOWED'] = "NO"
    end
  end
end
```

### 10. "Library not found"

**Error:**
```
ld: library not found for -lPods-MyApp
```

**Fix:**
```bash
# Clean and reinstall
pod deintegrate
pod install

# Verify in Xcode:
# Build Settings → Framework Search Paths includes:
# $(inherited)
# "${PODS_CONFIGURATION_BUILD_DIR}/..."
```

## Diagnostic Commands

### Check CocoaPods Version
```bash
pod --version

# Update CocoaPods
sudo gem install cocoapods
```

### Check Ruby Version
```bash
ruby --version

# CocoaPods requires Ruby 2.6+
# Update via Homebrew:
brew install ruby
```

### Validate Podfile
```bash
pod lib lint --verbose
```

### Show Installed Pods
```bash
pod list
```

### Search for Pod
```bash
pod search Alamofire
pod search --simple Alamofire  # Faster search
```

### Show Pod Info
```bash
pod spec cat Alamofire
pod spec which Alamofire
```

## Reset Everything

**Nuclear option** (when all else fails):
```bash
# 1. Deintegrate CocoaPods
pod deintegrate

# 2. Remove Pods folder
rm -rf Pods
rm -rf Podfile.lock

# 3. Clear CocoaPods cache
rm -rf ~/Library/Caches/CocoaPods

# 4. Update specs repo
pod repo update

# 5. Clean Xcode
rm -rf ~/Library/Developer/Xcode/DerivedData

# 6. Reinstall
pod install
```

## Xcode 15+ Issues

### DT_TOOLCHAIN_DIR Error

**Error:**
```
error: unable to find utility "ld"
```

**Fix:**
```ruby
post_install do |installer|
  installer.pods_project.targets.each do |target|
    target.build_configurations.each do |config|
      xcconfig_path = config.base_configuration_reference.real_path
      xcconfig = File.read(xcconfig_path)
      xcconfig_mod = xcconfig.gsub(/DT_TOOLCHAIN_DIR/, "TOOLCHAIN_DIR")
      File.open(xcconfig_path, "w") { |file| file << xcconfig_mod }
    end
  end
end
```

### Minimum Deployment Target

**Warning:**
```
The iOS deployment target is set to 8.0, but the range of supported deployment targets is 11.0 to 17.2
```

**Fix:**
```ruby
post_install do |installer|
  installer.pods_project.targets.each do |target|
    target.build_configurations.each do |config|
      config.build_settings['IPHONEOS_DEPLOYMENT_TARGET'] = '15.0'
    end
  end
end
```

## CI/CD Troubleshooting

### GitHub Actions

```yaml
- name: Install CocoaPods
  run: |
    sudo gem install cocoapods
    pod --version

- name: Cache Pods
  uses: actions/cache@v3
  with:
    path: Pods
    key: ${{ runner.os }}-pods-${{ hashFiles('**/Podfile.lock') }}

- name: Install Pods
  run: pod install
```

### GitLab CI

```yaml
before_script:
  - gem install cocoapods
  - pod install

cache:
  paths:
    - Pods/
```

## M1/M2 Mac Issues

### Ffi gem error

**Error:**
```
LoadError - dlsym(0x7f8e7d0, Init_ffi_c): symbol not found
```

**Fix:**
```bash
# Reinstall ffi gem
sudo gem uninstall ffi
sudo gem install ffi

# Or use system Ruby
/usr/bin/ruby -S gem install cocoapods
```

### Architecture mismatch

**Fix:**
```bash
# Install for Apple Silicon
arch -arm64 sudo gem install cocoapods

# Or use Rosetta
arch -x86_64 sudo gem install cocoapods
```

## Performance Issues

### Slow pod install

**Optimization:**
```bash
# Use CDN (faster than GitHub)
# In Podfile:
source 'https://cdn.cocoapods.org/'

# Skip docs generation
pod install --verbose --no-repo-update

# Parallel downloads
export COCOAPODS_PARALLEL_DOWNLOADS=10
pod install
```

### Large Pods folder

**Reduce size:**
```ruby
# Use subspecs instead of full pods
# Before:
# pod 'Firebase'  # ❌ 100+ MB

# After:
pod 'Firebase/Analytics'  # ✅ Only what you need
pod 'Firebase/Crashlytics'
```

## Migration Issues

### Migrating to SPM

See `spm-migration.md` for detailed guide.

### Downgrading Pod Version

```bash
# Specify exact version in Podfile
pod 'Alamofire', '5.7.0'

# Update
pod update Alamofire
```

## Best Practices to Avoid Issues

1. **Commit Podfile.lock** to version control
2. **Always use `.xcworkspace`** not `.xcodeproj`
3. **Run `pod install`** after pulling changes
4. **Use CDN** instead of GitHub specs
5. **Specify version constraints** in Podfile
6. **Update CocoaPods** regularly
7. **Clean build** after major changes
8. **Close Xcode** before pod operations
9. **Use post_install** hooks for build settings
10. **Cache Pods** in CI/CD
