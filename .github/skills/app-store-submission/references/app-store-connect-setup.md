# App Store Connect Setup

## Prerequisites
1. Apple Developer Program membership ($99/year)
2. App ID registered in Certificates, Identifiers & Profiles
3. Distribution certificate + provisioning profile
4. App record created in App Store Connect

## Create App Record
1. Go to App Store Connect → My Apps → "+"
2. Fill: Name, Primary Language, Bundle ID, SKU
3. Set pricing and availability
4. Configure app privacy (Privacy Nutrition Labels)

## Privacy Manifest (Required 2024+)
```xml
<!-- PrivacyInfo.xcprivacy -->
<dict>
    <key>NSPrivacyTracking</key>
    <false/>
    <key>NSPrivacyCollectedDataTypes</key>
    <array>
        <!-- Declare all data types collected -->
    </array>
    <key>NSPrivacyAccessedAPITypes</key>
    <array>
        <!-- Declare required reason APIs used -->
    </array>
</dict>
```

## Upload Binary
```bash
# Via Xcode: Product → Archive → Distribute App
# Via Fastlane:
fastlane deliver --submit_for_review
# Via altool:
xcrun altool --upload-app -f App.ipa -t ios -u user@email.com -p @keychain:AC_PASSWORD
```

## Review Credentials
- Provide demo account in App Review Information
- Include any special instructions for reviewer
- Ensure all features work on reviewer's device
