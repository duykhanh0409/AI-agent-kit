# Code Signing Troubleshooting

## Common Errors

### 1. "No matching provisioning profile found"

**Cause:** Provisioning profile doesn't match bundle ID or capabilities.

**Fix:**
```bash
# List available profiles
security find-identity -v -p codesigning

# Specify exact profile
xcodebuild \
  CODE_SIGN_IDENTITY="iPhone Distribution: My Company" \
  PROVISIONING_PROFILE_SPECIFIER="MyApp Production Profile"
```

### 2. "Certificate not trusted"

**Cause:** Apple WWDR certificate missing or expired.

**Fix:**
```bash
# Download and install WWDR certificate
curl -O https://www.apple.com/certificateauthority/AppleWWDRCAG3.cer
sudo security add-trusted-cert -d -r trustRoot -k /Library/Keychains/System.keychain AppleWWDRCAG3.cer
```

### 3. "Keychain locked" (CI)

**Cause:** Build agent can't access keychain.

**Fix:**
```bash
# Create temporary keychain
security create-keychain -p "" build.keychain
security default-keychain -s build.keychain
security unlock-keychain -p "" build.keychain
security set-keychain-settings build.keychain

# Import certificates
security import certificate.p12 -k build.keychain -P "$CERT_PASSWORD" -T /usr/bin/codesign
security set-key-partition-list -S apple-tool:,apple: -s -k "" build.keychain
```

### 4. "Code object is not signed at all"

**Cause:** Framework/binary missing signature.

**Fix:**
```bash
# Re-sign framework
codesign --force --sign "iPhone Developer" --timestamp MyFramework.framework
```

## Manual vs Automatic Signing

### Automatic Signing
```bash
xcodebuild \
  -workspace MyApp.xcworkspace \
  -scheme MyApp \
  -allowProvisioningUpdates \
  -authenticationKeyPath AuthKey_ABC123.p8 \
  -authenticationKeyID ABC123 \
  -authenticationKeyIssuerID xxxx-xxxx-xxxx-xxxx
```

**Pros:** Xcode manages profiles automatically
**Cons:** Requires network access, less control

### Manual Signing
```bash
xcodebuild \
  CODE_SIGN_STYLE=Manual \
  CODE_SIGN_IDENTITY="iPhone Distribution: Company Name (ABC123)" \
  PROVISIONING_PROFILE_SPECIFIER="MyApp Production"
```

**Pros:** Full control, offline builds
**Cons:** Manual profile management

## Provisioning Profile Locations

**User profiles:**
```
~/Library/MobileDevice/Provisioning Profiles/
```

**List installed profiles:**
```bash
ls -la ~/Library/MobileDevice/Provisioning\ Profiles/
```

**Install profile:**
```bash
cp MyApp_Production.mobileprovision ~/Library/MobileDevice/Provisioning\ Profiles/
```

## Debug Signing Issues

**Check certificate validity:**
```bash
security find-identity -v -p codesigning
```

**Check provisioning profile:**
```bash
security cms -D -i MyApp.mobileprovision
```

**Verify app signature:**
```bash
codesign -vv -d MyApp.app
```
