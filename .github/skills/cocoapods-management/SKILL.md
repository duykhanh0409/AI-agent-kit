---
name: cocoapods-management
description: CocoaPods dependency management and migration to SPM
version: 1.0.0
languages: [ruby]
platforms: [ios, macos]
tags: [cocoapods, dependencies, podfile, migration]
---

# CocoaPods Management Skill

Manage CocoaPods dependencies and migrate to SPM.

## Installation

```bash
# Install CocoaPods
sudo gem install cocoapods

# Setup
pod setup

# Check version
pod --version
```

## Basic Usage

```bash
# Initialize Podfile
pod init

# Install dependencies
pod install

# Update dependencies
pod update

# Update specific pod
pod update Alamofire

# Remove CocoaPods
pod deintegrate
```

## Podfile Structure

```ruby
platform :ios, '15.0'
use_frameworks!

target 'MyApp' do
  # Pods
  pod 'Alamofire', '~> 5.8'
  pod 'SwiftyJSON', '~> 5.0'

  target 'MyAppTests' do
    inherit! :search_paths
    pod 'Quick'
    pod 'Nimble'
  end
end

post_install do |installer|
  installer.pods_project.targets.each do |target|
    target.build_configurations.each do |config|
      config.build_settings['IPHONEOS_DEPLOYMENT_TARGET'] = '15.0'
    end
  end
end
```

## Version Constraints

```ruby
# Exact version
pod 'Alamofire', '5.8.0'

# Greater than or equal
pod 'Alamofire', '>= 5.8'

# Less than
pod 'Alamofire', '< 6.0'

# Optimistic operator (~>)
pod 'Alamofire', '~> 5.8'  # >= 5.8, < 6.0
pod 'Alamofire', '~> 5.8.0'  # >= 5.8.0, < 5.9.0

# Git source
pod 'MyPod', :git => 'https://github.com/user/MyPod.git'
pod 'MyPod', :git => 'https://github.com/user/MyPod.git', :branch => 'develop'
pod 'MyPod', :git => 'https://github.com/user/MyPod.git', :tag => '1.0.0'

# Local path
pod 'MyPod', :path => '../MyPod'
```

## Quick Commands

```bash
# Search for pod
pod search Alamofire

# Show pod info
pod spec cat Alamofire

# List installed pods
pod list

# Validate Podfile
pod lib lint

# Clean cache
rm -rf ~/Library/Caches/CocoaPods
```

## Migration to SPM

See `references/spm-migration.md` for step-by-step guide.

## Reference Files

- `references/podfile-best-practices.md` - Podfile optimization
- `references/troubleshooting-guide.md` - Common issues
- `references/spm-migration.md` - Migrate to Swift Package Manager
