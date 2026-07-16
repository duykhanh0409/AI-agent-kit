# Podfile Best Practices

## Basic Structure

```ruby
# Minimum iOS version
platform :ios, '15.0'

# Use dynamic frameworks (required for Swift)
use_frameworks!

# Inhibit warnings from pods (optional)
inhibit_all_warnings!

target 'MyApp' do
  # Production dependencies
  pod 'Alamofire', '~> 5.8'
  pod 'SwiftyJSON', '~> 5.0'

  target 'MyAppTests' do
    # Inherit search paths from parent
    inherit! :search_paths

    # Test-only dependencies
    pod 'Quick', '~> 7.0'
    pod 'Nimble', '~> 13.0'
  end

  target 'MyAppUITests' do
    inherit! :search_paths
  end
end

# Post-install hooks
post_install do |installer|
  installer.pods_project.targets.each do |target|
    target.build_configurations.each do |config|
      # Set deployment target
      config.build_settings['IPHONEOS_DEPLOYMENT_TARGET'] = '15.0'

      # Disable code coverage for pods
      config.build_settings['CLANG_ENABLE_CODE_COVERAGE'] = 'NO'
    end
  end
end
```

## Multiple Targets

```ruby
# Shared pods
def shared_pods
  pod 'Alamofire'
  pod 'SwiftyJSON'
end

# Network pods
def network_pods
  pod 'Moya'
  pod 'Kingfisher'
end

target 'MyApp' do
  shared_pods
  network_pods
end

target 'MyAppLite' do
  shared_pods
  # No network_pods
end
```

## Version Constraints

```ruby
# Recommended: Optimistic operator
pod 'Alamofire', '~> 5.8'  # Allows 5.8.x, not 6.0

# Avoid: No version (uses latest)
# pod 'Alamofire'  # ❌ Not reproducible

# Pin for stability
pod 'CriticalLibrary', '3.2.1'  # Exact version
```

## Subspecs

```ruby
# Full Firebase (large)
# pod 'Firebase'  # ❌ Don't do this

# Only needed modules (smaller)
pod 'Firebase/Analytics'  # ✅ Specific subspec
pod 'Firebase/Crashlytics'
pod 'Firebase/RemoteConfig'
```

## Configurations

```ruby
target 'MyApp' do
  # All configurations
  pod 'Alamofire'

  # Debug only
  pod 'FLEX', :configurations => ['Debug']

  # Release only
  pod 'AppCenter', :configurations => ['Release']
end
```

## Source Repositories

```ruby
# Use CocoaPods CDN (faster, default in modern versions)
source 'https://cdn.cocoapods.org/'

# Or GitHub (legacy)
# source 'https://github.com/CocoaPods/Specs.git'

# Private specs repo
source 'https://github.com/mycompany/PrivateSpecs.git'
source 'https://cdn.cocoapods.org/'  # Still need public repo

target 'MyApp' do
  pod 'PublicPod'
  pod 'PrivatePod'  # From private repo
end
```

## Inhibit Warnings

```ruby
# All pods
inhibit_all_warnings!

# Specific pod
pod 'NoisyLibrary', :inhibit_warnings => true

# All except specific
inhibit_all_warnings!
pod 'ImportantLibrary', :inhibit_warnings => false
```

## Modular Headers

```ruby
# Enable for all (better build times)
use_modular_headers!

# Enable for specific pod
pod 'SomeLibrary', :modular_headers => true
```

## Post Install Hooks

### Fix Deployment Target

```ruby
post_install do |installer|
  installer.pods_project.targets.each do |target|
    target.build_configurations.each do |config|
      if config.build_settings['IPHONEOS_DEPLOYMENT_TARGET'].to_f < 15.0
        config.build_settings['IPHONEOS_DEPLOYMENT_TARGET'] = '15.0'
      end
    end
  end
end
```

### Disable Bitcode

```ruby
post_install do |installer|
  installer.pods_project.targets.each do |target|
    target.build_configurations.each do |config|
      config.build_settings['ENABLE_BITCODE'] = 'NO'
    end
  end
end
```

### Code Signing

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

### Swift Version

```ruby
post_install do |installer|
  installer.pods_project.targets.each do |target|
    target.build_configurations.each do |config|
      config.build_settings['SWIFT_VERSION'] = '5.9'
    end
  end
end
```

## Podfile.lock

**Purpose:** Locks exact versions (like Package.resolved)

**Best practices:**
- Commit to version control
- Ensures team uses same versions
- Run `pod install` (not `pod update`) to use locked versions

## Abstract Targets (Reusable)

```ruby
abstract_target 'Shared' do
  pod 'Alamofire'
  pod 'SwiftyJSON'

  target 'MyApp' do
    pod 'FirebaseAnalytics'
  end

  target 'MyAppLite' do
    # Only gets Alamofire and SwiftyJSON
  end
end
```

## Environment Variables

```ruby
# Use environment variables
platform :ios, ENV['IOS_DEPLOYMENT_TARGET'] || '15.0'

target 'MyApp' do
  if ENV['USE_BETA_PODS'] == '1'
    pod 'BetaLibrary', :git => 'https://github.com/user/BetaLibrary', :branch => 'develop'
  else
    pod 'StableLibrary', '~> 2.0'
  end
end
```

## Script Phases (Podfile Plugin)

```ruby
plugin 'cocoapods-keys', {
  :project => "MyApp",
  :keys => [
    "ApiKey",
    "AnalyticsToken"
  ]
}
```

## Complete Real-World Example

```ruby
# CocoaPods CDN
source 'https://cdn.cocoapods.org/'

# Platform and version
platform :ios, '15.0'

# Global settings
use_frameworks!
inhibit_all_warnings!

# Shared dependencies
def shared_pods
  pod 'Alamofire', '~> 5.8'
  pod 'SwiftyJSON', '~> 5.0'
  pod 'Kingfisher', '~> 7.10'
end

def analytics_pods
  pod 'Firebase/Analytics'
  pod 'Firebase/Crashlytics'
end

# Main app target
target 'MyApp' do
  shared_pods
  analytics_pods

  # Production-only
  pod 'AppCenter', :configurations => ['Release']

  # Debug-only
  pod 'FLEX', '~> 5.0', :configurations => ['Debug']

  # Tests
  target 'MyAppTests' do
    inherit! :search_paths
    pod 'Quick', '~> 7.0'
    pod 'Nimble', '~> 13.0'
  end

  target 'MyAppUITests' do
    inherit! :search_paths
  end
end

# Lite version (fewer dependencies)
target 'MyAppLite' do
  shared_pods
  # No analytics
end

# Post-install configuration
post_install do |installer|
  installer.pods_project.targets.each do |target|
    target.build_configurations.each do |config|
      # Minimum deployment target
      config.build_settings['IPHONEOS_DEPLOYMENT_TARGET'] = '15.0'

      # Disable bitcode
      config.build_settings['ENABLE_BITCODE'] = 'NO'

      # Disable code coverage for pods
      config.build_settings['CLANG_ENABLE_CODE_COVERAGE'] = 'NO'

      # Swift version
      config.build_settings['SWIFT_VERSION'] = '5.9'

      # Optimize for size in release
      if config.name.include?("Release")
        config.build_settings['SWIFT_OPTIMIZATION_LEVEL'] = '-Osize'
      end
    end
  end

  # Fix for Xcode 15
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

## Performance Tips

1. **Use CDN** (faster than GitHub)
2. **Specify versions** (avoid version resolution)
3. **Use subspecs** (smaller dependencies)
4. **Enable modular headers** (parallel builds)
5. **Cache Pods** in CI/CD
6. **Run `pod install`** not `pod update` (unless intentionally updating)

## Security Best Practices

1. **Commit Podfile.lock** (reproducible builds)
2. **Audit dependencies** regularly
3. **Use exact versions** for critical libraries
4. **Review podspec** before adding new pods
5. **Scan for vulnerabilities** (GitHub Dependabot, Snyk)
