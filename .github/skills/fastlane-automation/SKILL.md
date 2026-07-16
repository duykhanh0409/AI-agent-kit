---
name: fastlane-automation
description: Automate iOS builds, signing, and deployment with Fastlane
version: 1.0.0
languages: [ruby]
platforms: [ios]
tags: [fastlane, automation, ci-cd, deployment, signing]
---

# Fastlane Automation Skill

Automate iOS app builds, code signing, and deployment.

## Installation

```bash
# Install via RubyGems
sudo gem install fastlane

# Or via Homebrew
brew install fastlane

# Initialize in project
cd /path/to/project
fastlane init
```

## Common Lanes

### Testing
```ruby
lane :test do
  run_tests(
    workspace: "MyApp.xcworkspace",
    scheme: "MyApp",
    devices: ["iPhone 15"]
  )
end
```

### Beta (TestFlight)
```ruby
lane :beta do
  increment_build_number
  build_app(scheme: "MyApp")
  upload_to_testflight
  slack(message: "New beta build uploaded!")
end
```

### Release (App Store)
```ruby
lane :release do
  ensure_git_status_clean
  increment_build_number
  build_app(scheme: "MyApp", export_method: "app-store")
  upload_to_app_store
  add_git_tag(tag: "v#{get_version_number}")
  push_to_git_remote
end
```

## Quick Commands

```bash
# Run tests
fastlane test

# Build for beta
fastlane beta

# Deploy to App Store
fastlane release

# List available lanes
fastlane lanes
```

## Code Signing (Match)

```bash
# Setup match
fastlane match init

# Generate certificates
fastlane match development
fastlane match appstore

# In lane
match(type: "appstore")
```

## Structure

```
fastlane/
├── Fastfile           # Lane definitions
├── Appfile            # App identifier, Apple ID
├── Matchfile          # Match configuration
└── Pluginfile         # Fastlane plugins
```

## Reference Files

- `references/fastfile-setup.md` - Fastfile structure and actions
- `references/match-signing.md` - Automated code signing
- `references/app-store-deployment.md` - Upload to App Store
