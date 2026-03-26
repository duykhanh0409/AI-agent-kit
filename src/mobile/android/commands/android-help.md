---
name: android-help
description: Get help with Android commands, skills, and agents
---

# Android Help

Get information about available Android development tools.

## Usage
```
/android-help [topic]
```

## Topics
- `commands` - List all Android commands
- `skills` - List Android skills
- `agents` - List Android agents
- `search <query>` - Search for specific help

## Available Commands

| Command | Description |
|---------|-------------|
| `/build` | Build APK/AAB |
| `/test` | Run unit/UI tests |
| `/lint` | Run linters |
| `/fix` | Fix issues |
| `/fix-fast` | Quick fixes |
| `/fix-hard` | Deep diagnosis |
| `/fix-ci` | Fix CI failures |
| `/fix-parallel` | Parallel fixes |
| `/fix-ui` | Fix UI issues |
| `/deploy` | Deploy to Play Store |
| `/sign` | Configure signing |
| `/arch` | Analyze architecture |
| `/preview` | Preview UI |
| `/debug` | Debug application |

## Available Skills

| Skill | Purpose |
|-------|---------|
| `android-architecture` | MVVM, MVI, Clean Architecture |
| `android-testing` | JUnit, Espresso, Robolectric |
| `android-debugging` | Logcat, Profiler |
| `android-security` | ProGuard, Encryption |
| `gradle-management` | Build config, dependencies |
| `jetpack-compose-components` | Compose UI |
| `android-xml-layouts` | Traditional Views |
| `google-play-submission` | Play Store releases |
| `kotlin-patterns` | Coroutines, Flow |
| `room-database` | Room ORM |

## Available Agents

| Agent | Role |
|-------|------|
| `planner` | Architecture planning |
| `developer` | Implementation |
| `compose-ui-builder` | Compose UI |
| `tester` | Testing |
| `gradle-doctor` | Build troubleshooting |
| `play-store-deployer` | Deployment |

## Quick Examples

```
# Build release
/build release

# Run all tests
/test all

# Deploy to internal track
/deploy internal

# Fix CI issues
/fix-ci github
```
