# App Store Deployment

## Upload to TestFlight

```ruby
lane :beta do
  # Code signing
  match(type: "appstore", readonly: is_ci)

  # Increment build number
  increment_build_number(
    build_number: latest_testflight_build_number + 1
  )

  # Build IPA
  build_app(
    scheme: "MyApp",
    export_method: "app-store"
  )

  # Upload to TestFlight
  upload_to_testflight(
    skip_waiting_for_build_processing: true,  # Don't wait for Apple processing
    distribute_external: false,               # Internal testers only
    notify_external_testers: false,
    changelog: "Bug fixes and improvements",
    groups: ["Internal Testers"],             # TestFlight groups
    demo_account_required: false,
    beta_app_review_info: {
      contact_email: "support@example.com",
      contact_first_name: "John",
      contact_last_name: "Doe",
      contact_phone: "5558675309",
      demo_account_name: "demo@example.com",
      demo_account_password: "demo123",
      notes: "Test with demo account"
    }
  )
end

# Pilot is alias for upload_to_testflight
pilot(skip_submission: true)
```

## Upload to App Store

```ruby
lane :release do
  # Pre-checks
  ensure_git_status_clean
  ensure_git_branch(branch: "main")

  # Tests
  run_tests(scheme: "MyApp")

  # Code signing
  match(type: "appstore", readonly: is_ci)

  # Version bump
  increment_version_number(bump_type: "patch")
  increment_build_number

  # Build
  build_app(
    scheme: "MyApp",
    export_method: "app-store",
    include_bitcode: false,  # Bitcode deprecated
    include_symbols: true
  )

  # Upload metadata + binary
  upload_to_app_store(
    force: true,                          # Skip HTML verification
    submit_for_review: true,              # Auto-submit after upload
    automatic_release: false,             # Manual release after approval
    precheck_include_in_app_purchases: false,
    submission_information: {
      add_id_info_uses_idfa: false,       # IDFA usage
      export_compliance_uses_encryption: false,  # Export compliance
      content_rights_contains_third_party_content: false
    },
    app_version: get_version_number
  )

  # Git tags
  add_git_tag(tag: "v#{get_version_number}")
  push_to_git_remote

  # Notify team
  slack(
    message: "🚀 Version #{get_version_number} submitted to App Store",
    success: true
  )
end
```

## Metadata Management

### Upload Metadata Only
```ruby
lane :update_metadata do
  upload_to_app_store(
    skip_binary_upload: true,      # Don't upload IPA
    skip_screenshots: true,         # Don't upload screenshots
    skip_metadata: false,           # Upload metadata
    force: true
  )
end
```

### Deliver Metadata Structure
```
fastlane/metadata/
├── app_icon.png
├── copyright.txt
├── primary_category.txt
├── secondary_category.txt
├── en-US/
│   ├── description.txt
│   ├── keywords.txt
│   ├── marketing_url.txt
│   ├── name.txt
│   ├── privacy_url.txt
│   ├── promotional_text.txt
│   ├── release_notes.txt
│   ├── subtitle.txt
│   ├── support_url.txt
│   └── screenshots/
│       ├── iPhone 6.7"/
│       │   ├── 1_screenshot.png
│       │   └── 2_screenshot.png
│       └── iPad Pro (12.9-inch)/
│           └── 1_screenshot.png
└── review_information/
    ├── demo_user.txt
    ├── demo_password.txt
    ├── email_address.txt
    ├── first_name.txt
    ├── last_name.txt
    ├── phone_number.txt
    └── notes.txt
```

**Generate template:**
```bash
fastlane deliver init
```

**description.txt:**
```
MyApp helps you stay productive with powerful features:

• Feature 1
• Feature 2
• Feature 3

Download now and boost your productivity!
```

**keywords.txt:**
```
productivity,todo,tasks,gtd
```

## Screenshots

### Automated Screenshots
```ruby
lane :screenshots do
  capture_screenshots(
    scheme: "MyAppUITests",
    devices: [
      "iPhone 15 Pro Max",  # 6.7"
      "iPhone 15 Pro",      # 6.1"
      "iPhone SE (3rd generation)",  # 4.7"
      "iPad Pro (12.9-inch) (6th generation)"
    ],
    languages: ["en-US", "es-ES"],
    output_directory: "./fastlane/screenshots",
    clear_previous_screenshots: true,
    reinstall_app: true,
    erase_simulator: true
  )

  # Add device frames
  frame_screenshots(
    white: false,
    path: "./fastlane/screenshots"
  )
end
```

**UI Test for Screenshots:**
```swift
class ScreenshotTests: XCTestCase {
    func testTakeScreenshots() {
        let app = XCUIApplication()
        setupSnapshot(app)
        app.launch()

        snapshot("01-HomeScreen")

        app.buttons["Settings"].tap()
        snapshot("02-Settings")

        app.buttons["Profile"].tap()
        snapshot("03-Profile")
    }
}
```

**Snapfile:**
```ruby
# fastlane/Snapfile
devices([
  "iPhone 15 Pro Max",
  "iPad Pro (12.9-inch) (6th generation)"
])

languages([
  "en-US",
  "es-ES"
])

scheme("MyAppUITests")
output_directory("./fastlane/screenshots")
clear_previous_screenshots(true)
reinstall_app(true)
```

## App Store Connect API

### Setup API Key
1. App Store Connect → Users and Access → Keys
2. Generate API Key → Download .p8 file
3. Note Key ID and Issuer ID

**Use in Fastfile:**
```ruby
lane :deploy do
  api_key = app_store_connect_api_key(
    key_id: "ABC123DEF4",
    issuer_id: "xxxx-xxxx-xxxx-xxxx",
    key_filepath: "./AuthKey_ABC123DEF4.p8"
  )

  upload_to_testflight(
    api_key: api_key,
    skip_waiting_for_build_processing: true
  )
end
```

**Or use environment variable:**
```bash
export APP_STORE_CONNECT_API_KEY_PATH="/path/to/AuthKey.p8"
export APP_STORE_CONNECT_API_KEY_ID="ABC123DEF4"
export APP_STORE_CONNECT_API_ISSUER_ID="xxxx-xxxx-xxxx-xxxx"
```

## Phased Release

```ruby
upload_to_app_store(
  phased_release: true,  # Enable phased release (7-day rollout)
  automatic_release: true
)
```

## Version Management

```ruby
lane :prepare_release do |options|
  version_type = options[:type] || "patch"  # major, minor, patch

  # Increment version
  increment_version_number(bump_type: version_type)

  # Sync build number with TestFlight
  increment_build_number(
    build_number: latest_testflight_build_number + 1
  )

  version = get_version_number
  build = get_build_number

  puts "Preparing release: #{version} (#{build})"

  # Update changelog
  changelog = prompt(text: "What's new in this version?")
  File.write("./fastlane/metadata/en-US/release_notes.txt", changelog)

  # Commit version bump
  git_commit(
    path: ["*.pbxproj", "./fastlane/metadata/en-US/release_notes.txt"],
    message: "Bump version to #{version} (#{build})"
  )
end
```

## Complete Deployment Pipeline

```ruby
lane :deploy_production do
  # 1. Validation
  ensure_git_status_clean
  ensure_git_branch(branch: "main")

  # 2. Tests
  run_tests(scheme: "MyApp")

  # 3. Prepare release
  prepare_release(type: "minor")

  # 4. Build
  match(type: "appstore", readonly: is_ci)
  build_app(scheme: "MyApp", export_method: "app-store")

  # 5. Upload
  upload_to_app_store(
    submit_for_review: true,
    automatic_release: true,
    force: true,
    precheck_include_in_app_purchases: false
  )

  # 6. Git operations
  version = get_version_number
  add_git_tag(tag: "v#{version}")
  push_to_git_remote

  # 7. Notifications
  slack(
    message: "🎉 Version #{version} submitted to App Store!",
    channel: "#releases",
    success: true
  )

  # 8. Create GitHub release
  github_release = set_github_release(
    repository_name: "yourcompany/myapp",
    api_token: ENV["GITHUB_TOKEN"],
    name: "v#{version}",
    tag_name: "v#{version}",
    description: File.read("./fastlane/metadata/en-US/release_notes.txt"),
    commitish: "main",
    upload_assets: ["./MyApp.ipa"]
  )
end
```

## Precheck (Validation)

```ruby
# Validate metadata before upload
lane :validate do
  precheck(
    app_identifier: "com.example.myapp",
    include_in_app_purchases: false,
    default_rule_level: :error  # :skip, :warn, :error
  )
end
```

## Troubleshooting

### Two-Factor Authentication
```bash
# Generate session
fastlane spaceauth -u developer@example.com

# Copy output to:
export FASTLANE_SESSION='<session-string>'
```

### App-Specific Password
```bash
# Generate at appleid.apple.com
export FASTLANE_APPLE_APPLICATION_SPECIFIC_PASSWORD='xxxx-xxxx-xxxx-xxxx'
```

### Binary Rejected
```ruby
# Don't submit automatically
upload_to_app_store(
  submit_for_review: false,  # Review in App Store Connect first
  skip_screenshots: true,
  skip_metadata: true
)
```
