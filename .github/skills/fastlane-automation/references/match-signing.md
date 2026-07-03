# Match - Code Signing

## Overview

Match stores certificates and provisioning profiles in Git repository (encrypted).
All team members use same certificates = no signing conflicts.

## Initial Setup

```bash
# Initialize match
fastlane match init

# Choose storage:
# 1. git (recommended)
# 2. google_cloud
# 3. s3
```

**Creates Matchfile:**
```ruby
# fastlane/Matchfile
git_url("https://github.com/your-team/certificates")
storage_mode("git")
type("development")  # appstore, adhoc, enterprise

app_identifier(["com.example.myapp"])
username("developer@example.com")
```

## Generate Certificates

```bash
# Development certificates
fastlane match development

# Distribution certificates
fastlane match appstore

# Ad Hoc
fastlane match adhoc

# All types at once
fastlane match appstore
fastlane match development
```

**First run prompts for:**
- Git repository URL
- Passphrase (encrypt certificates)
- Apple ID credentials

## Using in Fastfile

```ruby
lane :beta do
  # Readonly mode (CI)
  match(
    type: "appstore",
    readonly: true  # Don't create new certificates
  )

  build_app(scheme: "MyApp")
  upload_to_testflight
end

lane :development do
  match(
    type: "development",
    force_for_new_devices: true  # Update profile if new device
  )

  build_app(
    scheme: "MyApp",
    export_method: "development"
  )
end
```

## CI/CD Setup

### 1. Clone Certificates Repo

**GitHub Actions:**
```yaml
- name: Setup code signing
  env:
    MATCH_PASSWORD: ${{ secrets.MATCH_PASSWORD }}
    MATCH_GIT_BASIC_AUTHORIZATION: ${{ secrets.MATCH_GIT_BASIC_AUTHORIZATION }}
  run: |
    fastlane match appstore --readonly
```

**GitLab CI:**
```yaml
variables:
  MATCH_PASSWORD: $CI_MATCH_PASSWORD
  MATCH_GIT_BASIC_AUTHORIZATION: $CI_GIT_AUTH

before_script:
  - fastlane match appstore --readonly
```

### 2. Environment Variables

```bash
# Passphrase
export MATCH_PASSWORD="your-passphrase"

# Git basic auth (username:token base64)
export MATCH_GIT_BASIC_AUTHORIZATION=$(echo -n "username:token" | base64)

# Or use SSH (add deploy key to certificates repo)
export MATCH_GIT_URL="git@github.com:your-team/certificates.git"
```

## Advanced Configuration

### Multiple Targets
```ruby
# Matchfile
app_identifier(["com.example.myapp", "com.example.myapp.widget"])

# In Fastfile
match(
  type: "appstore",
  app_identifier: ["com.example.myapp", "com.example.myapp.widget"]
)
```

### Multiple Teams
```ruby
lane :match_team_a do
  match(
    type: "appstore",
    team_id: "ABC123",
    git_branch: "team-a"
  )
end

lane :match_team_b do
  match(
    type: "appstore",
    team_id: "DEF456",
    git_branch: "team-b"
  )
end
```

### Custom Storage Path
```ruby
match(
  type: "appstore",
  git_url: "https://github.com/your-team/certificates",
  git_branch: "production",
  shallow_clone: true,  # Faster clone
  clone_branch_directly: true
)
```

## Troubleshooting

### Revoke and Regenerate
```bash
# Nuke existing certificates (careful!)
fastlane match nuke development
fastlane match nuke distribution

# Then regenerate
fastlane match development
fastlane match appstore
```

### Update Devices
```bash
# Register new devices in Developer Portal, then:
fastlane match development --force_for_new_devices
```

### Certificate Expired
```bash
# Check expiration
fastlane match appstore --readonly

# Regenerate (removes old, creates new)
fastlane match appstore --force
```

### Decrypt Manually
```bash
# Clone certificates repo
git clone https://github.com/your-team/certificates

# Decrypt
openssl aes-256-cbc -d -in certs/development/ABC123.p12.enc -out cert.p12

# Enter passphrase when prompted
```

## Security Best Practices

1. **Use separate Git repo** for certificates (not app repo)
2. **Rotate passphrase** annually
3. **Restrict repo access** (only team members)
4. **Use readonly mode** in CI (prevent accidental regeneration)
5. **Store passphrase** in secrets manager (1Password, Vault)
6. **Enable 2FA** on Apple Developer account
7. **Audit certificate access** regularly

## Match vs Manual Signing

| Aspect | Match | Manual |
|--------|-------|--------|
| Setup time | 10 min | 1 hour+ |
| Team onboarding | 2 min | 30 min |
| Conflicts | None | Common |
| CI/CD | Easy | Complex |
| Maintenance | Low | High |

## Complete Example

**Matchfile:**
```ruby
git_url("https://github.com/yourcompany/certificates")
storage_mode("git")
type("appstore")

app_identifier([
  "com.example.myapp",
  "com.example.myapp.widget",
  "com.example.myapp.watchapp"
])

username("developer@example.com")
team_id("ABC123DEF4")
```

**Fastfile:**
```ruby
lane :setup_signing do |options|
  match(
    type: options[:type],
    readonly: is_ci,
    app_identifier: [
      "com.example.myapp",
      "com.example.myapp.widget"
    ]
  )
end

lane :beta do
  setup_signing(type: "appstore")
  build_app(
    scheme: "MyApp",
    export_method: "app-store",
    export_options: {
      provisioningProfiles: {
        "com.example.myapp" => "match AppStore com.example.myapp",
        "com.example.myapp.widget" => "match AppStore com.example.myapp.widget"
      }
    }
  )
  upload_to_testflight
end
```

**CI Environment Variables:**
```bash
MATCH_PASSWORD=<strong-passphrase>
MATCH_GIT_BASIC_AUTHORIZATION=<base64-encoded-token>
FASTLANE_USER=developer@example.com
FASTLANE_PASSWORD=<app-specific-password>
FASTLANE_SESSION=<session-cookie>  # From fastlane spaceauth
```

## Migration from Manual

1. **Backup existing certificates** (.p12 files)
2. **Run match init**
3. **Import existing certs** (optional):
   ```bash
   fastlane match import \
     --type appstore \
     --certificate_path ./cert.p12 \
     --provisioning_profile_path ./profile.mobileprovision
   ```
4. **Or generate new** with `fastlane match appstore`
5. **Update Xcode** to use match profiles
6. **Test build** locally
7. **Update CI** to use match
8. **Remove old certificates** from Keychain
