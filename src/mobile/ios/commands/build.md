---
description: ⚡ Build iOS app with xcodebuild
argument-hint: [scheme] [configuration]
---

## Your mission
<task>
Build iOS app: $ARGUMENTS
</task>

## Workflow

1. **Detect project**
   - Run: `bash $HOME/.claude/scripts/detect-xcode-project.sh`
   - Determine workspace vs project

2. **Activate skill**
   - Activate `xcode-build` skill

3. **Build**
   - If scheme provided: Use it
   - Else: Ask user to select scheme (use `list-schemes.sh`)
   - Configuration: Release (default) or Debug
   - Run: `xcodebuild -workspace/-project ... -scheme ... -configuration ...`
   - Pipe to xcbeautify if available

4. **Report**
   - Success: Build duration, output path
   - Failure: Errors with suggested fixes
