---
name: preview
description: Preview Compose UI or launch emulator
---

# Preview Android UI

Preview Compose components or launch emulator for testing.

## Usage
```
/preview [mode]
```

## Modes
- `compose` - Compose Preview in Android Studio
- `emulator` - Launch emulator
- `device` - Deploy to connected device

## Compose Preview

Add `@Preview` annotation:
```kotlin
@Preview(showBackground = true)
@Composable
fun UserCardPreview() {
    AppTheme {
        UserCard(user = User.sample())
    }
}

@Preview(
    name = "Dark Mode",
    uiMode = Configuration.UI_MODE_NIGHT_YES
)
@Composable
fun UserCardDarkPreview() {
    AppTheme {
        UserCard(user = User.sample())
    }
}
```

## Emulator Management

```bash
# List available AVDs
emulator -list-avds

# Launch emulator
emulator -avd Pixel_7_API_34

# Cold boot (fresh start)
emulator -avd Pixel_7_API_34 -no-snapshot-load
```

## Deploy to Device

```bash
# List connected devices
adb devices

# Install APK
adb install app/build/outputs/apk/debug/app-debug.apk

# Install and launch
./gradlew installDebug && adb shell am start -n com.example.app/.MainActivity
```

## Hot Reload (Compose)

1. Enable Live Edit in Android Studio settings
2. Make UI changes
3. Changes apply without full rebuild

## Multi-Device Preview

```kotlin
@Preview(device = Devices.PIXEL_4)
@Preview(device = Devices.TABLET)
@Preview(device = Devices.FOLDABLE)
@Composable
fun ResponsivePreview() { }
```
