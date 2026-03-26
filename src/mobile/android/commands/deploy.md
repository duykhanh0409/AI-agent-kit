---
name: deploy
description: Deploy Android app to Play Store or internal distribution
---

# Deploy Android App

Deploy to Google Play Store tracks or internal distribution.

## Usage
```
/deploy [track]
```

## Tracks
- `internal` - Internal testing (immediate)
- `closed` - Closed beta testing
- `open` - Open beta testing
- `production` - Production release

## Prerequisites

1. **Signing configured**
   - Upload keystore created
   - Play App Signing enrolled

2. **Service account**
   - Created in Google Cloud Console
   - Granted access in Play Console
   - JSON key downloaded

3. **Gradle Play Publisher**
   ```kotlin
   plugins {
       id("com.github.triplet.play") version "3.8.6"
   }
   ```

## Steps

### Manual Deployment

1. Build release AAB
   ```bash
   ./gradlew bundleRelease
   ```

2. Upload to Play Console
   - Select release track
   - Upload AAB
   - Add release notes
   - Review and rollout

### Automated Deployment

```bash
# Internal track
./gradlew publishReleaseBundle

# Specific track
./gradlew publishReleaseBundle --track closed

# Promote from internal to production
./gradlew promoteArtifact --from-track internal --track production
```

## Staged Rollout

```bash
# Start at 10%
./gradlew publishReleaseBundle --user-fraction 0.1 --release-status inProgress

# Increase to 50%
./gradlew publishReleaseBundle --user-fraction 0.5

# Full rollout
./gradlew publishReleaseBundle --release-status completed
```

## Release Notes

Create `app/src/main/play/release-notes/en-US/default.txt`:

```
What's new:
• New feature X
• Bug fix Y
• Performance improvements
```
