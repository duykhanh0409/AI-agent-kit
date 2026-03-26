---
name: sign
description: Configure Android app signing
---

# Configure App Signing

Set up signing configuration for release builds.

## Usage
```
/sign [action]
```

## Actions
- `create` - Create new keystore
- `configure` - Set up signing in Gradle
- `verify` - Verify signing configuration

## Create Keystore

```bash
keytool -genkey -v \
  -keystore upload-keystore.jks \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000 \
  -alias upload
```

**Prompts:**
- Keystore password
- Key password
- Name, Organization, Location

## Configure Signing

### Local Development (DO NOT COMMIT)

Create `keystore.properties`:
```properties
storeFile=../upload-keystore.jks
storePassword=your_store_password
keyAlias=upload
keyPassword=your_key_password
```

### build.gradle.kts

```kotlin
import java.util.Properties

val keystoreProperties = Properties()
val keystorePropertiesFile = rootProject.file("keystore.properties")
if (keystorePropertiesFile.exists()) {
    keystoreProperties.load(keystorePropertiesFile.inputStream())
}

android {
    signingConfigs {
        create("release") {
            storeFile = file(keystoreProperties["storeFile"] as String)
            storePassword = keystoreProperties["storePassword"] as String
            keyAlias = keystoreProperties["keyAlias"] as String
            keyPassword = keystoreProperties["keyPassword"] as String
        }
    }
    buildTypes {
        release {
            signingConfig = signingConfigs.getByName("release")
        }
    }
}
```

### CI/CD (Environment Variables)

```kotlin
signingConfigs {
    create("release") {
        storeFile = file(System.getenv("KEYSTORE_PATH") ?: "keystore.jks")
        storePassword = System.getenv("KEYSTORE_PASSWORD") ?: ""
        keyAlias = System.getenv("KEY_ALIAS") ?: ""
        keyPassword = System.getenv("KEY_PASSWORD") ?: ""
    }
}
```

## Verify Signing

```bash
# Check APK signature
jarsigner -verify -verbose app-release.apk

# Check AAB signature
jarsigner -verify -verbose app-release.aab

# View certificate info
keytool -list -v -keystore upload-keystore.jks
```

## Play App Signing

1. Enroll in Play Console → Setup → App signing
2. Export upload key certificate
3. Upload to Play Console
4. Google manages app signing key
5. You sign with upload key only
