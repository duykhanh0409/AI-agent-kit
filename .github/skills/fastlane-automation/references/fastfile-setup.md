# Fastfile Setup

## Basic Structure

```ruby
# fastlane/Fastfile
default_platform(:ios)

platform :ios do
  before_all do
    # Runs before all lanes
    ensure_git_status_clean
    cocoapods  # Or: spm if using Swift Package Manager
  end

  desc "Run tests"
  lane :test do
    run_tests(
      workspace: "MyApp.xcworkspace",
      scheme: "MyApp",
      devices: ["iPhone 15", "iPad Pro (12.9-inch)"],
      code_coverage: true
    )
  end

  after_all do |lane|
    # Runs after successful lane execution
    notification(message: "#{lane} completed successfully")
  end

  error do |lane, exception|
    # Runs on error
    slack(
      message: "#{lane} failed: #{exception.message}",
      success: false
    )
  end
end
```

## Appfile

```ruby
# fastlane/Appfile
app_identifier("com.example.myapp")
apple_id("developer@example.com")
team_id("ABC123DEF4")

# Different identifiers per lane
for_platform :ios do
  for_lane :beta do
    app_identifier("com.example.myapp.beta")
  end
end
```

## Common Actions

### Build App
```ruby
lane :build do
  build_app(
    scheme: "MyApp",
    workspace: "MyApp.xcworkspace",
    configuration: "Release",
    export_method: "app-store",
    export_options: {
      provisioningProfiles: {
        "com.example.myapp" => "MyApp AppStore"
      }
    },
    output_directory: "./build",
    output_name: "MyApp.ipa"
  )
end

# Gym is alias for build_app
gym(scheme: "MyApp")
```

### Run Tests
```ruby
lane :test do
  run_tests(
    workspace: "MyApp.xcworkspace",
    scheme: "MyApp",
    devices: ["iPhone 15"],
    clean: true,
    code_coverage: true,
    output_directory: "./test_output",
    output_types: "html,junit"
  )
end

# Scan is alias for run_tests
scan(scheme: "MyApp")
```

### Increment Version
```ruby
lane :bump_version do
  # Increment build number
  increment_build_number(
    build_number: latest_testflight_build_number + 1
  )

  # Increment version number
  increment_version_number(
    bump_type: "patch"  # major, minor, patch
  )

  # Get current values
  version = get_version_number(xcodeproj: "MyApp.xcodeproj")
  build = get_build_number(xcodeproj: "MyApp.xcodeproj")

  puts "Version: #{version} (#{build})"
end
```

### Git Operations
```ruby
lane :release do
  ensure_git_status_clean  # Verify no uncommitted changes
  ensure_git_branch(branch: "main")  # Verify on correct branch

  # After build
  add_git_tag(
    tag: "v#{get_version_number}",
    message: "Release version #{get_version_number}"
  )

  push_to_git_remote(
    remote: "origin",
    tags: true
  )

  commit_version_bump(
    message: "Bump version to #{get_version_number}",
    xcodeproj: "MyApp.xcodeproj"
  )
end
```

### Screenshots
```ruby
lane :screenshots do
  capture_screenshots(
    scheme: "MyAppUITests",
    output_directory: "./screenshots"
  )

  frame_screenshots(white: true)  # Add device frames

  upload_to_app_store(
    screenshots_path: "./screenshots",
    skip_binary_upload: true,
    skip_metadata: true
  )
end
```

### Notifications
```ruby
lane :beta do
  # ... build steps ...

  # Slack
  slack(
    message: "New beta build #{get_build_number}",
    channel: "#ios-builds",
    success: true,
    payload: {
      "Version" => get_version_number,
      "Build" => get_build_number
    }
  )

  # Email (via mailgun plugin)
  mailgun(
    to: "team@example.com",
    subject: "New Beta Build",
    text: "Version #{get_version_number} is ready"
  )
end
```

## Environment Variables

```ruby
# Access in Fastfile
api_key = ENV["APP_STORE_CONNECT_API_KEY"]

lane :deploy do
  upload_to_app_store(
    api_key_path: ENV["API_KEY_PATH"],
    skip_screenshots: true
  )
end
```

**.env file:**
```
APP_STORE_CONNECT_API_KEY=/path/to/key.json
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/xxx
```

**Load .env:**
```ruby
# fastlane/Fastfile
before_all do
  Dotenv.load('.env.secret')  # Load environment variables
end
```

## Private Lanes

```ruby
# Private lanes (not shown in fastlane lanes)
private_lane :setup_signing do
  match(
    type: "appstore",
    readonly: true
  )
end

lane :release do
  setup_signing  # Call private lane
  build_app(scheme: "MyApp")
end
```

## Parameters

```ruby
lane :deploy do |options|
  environment = options[:environment] || "production"
  skip_tests = options[:skip_tests] || false

  run_tests unless skip_tests

  if environment == "staging"
    build_app(scheme: "MyApp-Staging")
  else
    build_app(scheme: "MyApp")
  end
end

# Usage: fastlane deploy environment:staging skip_tests:true
```

## Plugins

```ruby
# fastlane/Pluginfile
gem 'fastlane-plugin-changelog'
gem 'fastlane-plugin-versioning'

# Use in Fastfile
lane :release do
  changelog = read_changelog  # From changelog plugin

  upload_to_app_store(
    changelog: changelog
  )
end
```

**Install plugins:**
```bash
fastlane add_plugin changelog
```

## Complete Example

```ruby
default_platform(:ios)

platform :ios do
  before_all do
    ensure_git_status_clean
    setup_ci if ENV["CI"]
  end

  desc "Run unit and UI tests"
  lane :test do
    run_tests(
      workspace: "MyApp.xcworkspace",
      scheme: "MyApp",
      devices: ["iPhone 15"],
      code_coverage: true
    )
  end

  desc "Build and upload to TestFlight"
  lane :beta do
    match(type: "appstore", readonly: is_ci)
    increment_build_number(xcodeproj: "MyApp.xcodeproj")

    build_app(
      scheme: "MyApp",
      export_method: "app-store"
    )

    upload_to_testflight(
      skip_waiting_for_build_processing: true,
      distribute_external: false
    )

    slack(
      message: "New beta: v#{get_version_number} (#{get_build_number})",
      success: true
    )
  end

  desc "Deploy to App Store"
  lane :release do
    ensure_git_branch(branch: "main")
    test
    match(type: "appstore", readonly: is_ci)

    build_app(
      scheme: "MyApp",
      export_method: "app-store"
    )

    upload_to_app_store(
      force: true,
      submit_for_review: true,
      automatic_release: false,
      precheck_include_in_app_purchases: false
    )

    version = get_version_number
    add_git_tag(tag: "v#{version}")
    push_to_git_remote
  end
end
```
