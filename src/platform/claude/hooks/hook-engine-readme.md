# tpp-mobile-agentic-kit Hook Engine

Complete hook system for Claude Code AI integration with iOS/Android development workflows.

## Architecture

### Directory Structure

```
src/platform/claude/hooks/
├── lib/                              # Shared utilities
│   ├── ck-config-utils.cjs          # Config loading from ~/.claude/.ck.json
│   ├── context-builder.cjs          # Markdown context builders
│   ├── context-tracker.cjs          # Session state tracking
│   ├── privacy-checker.cjs          # Sensitive file detection (enhanced)
│   ├── project-detector.cjs         # Xcode project finder
│   └── scout-checker.cjs            # Build directory blocker (enhanced)
│
├── scout-block/                      # Scout-block modules (NEW)
│   ├── vendor/ignore.cjs            # Vendored gitignore parser
│   ├── pattern-matcher.cjs          # .ckignore pattern matching
│   ├── path-extractor.cjs           # Extract paths from tool input
│   ├── broad-pattern-detector.cjs   # Detect broad glob patterns
│   └── error-formatter.cjs          # Rich error messages
│
├── session-init.cjs                 # SessionStart: env + Xcode detection
├── subagent-init.cjs                # SubagentStart: plan context + naming
├── dev-rules-reminder.cjs           # UserPromptSubmit: YAGNI/KISS/DRY
├── usage-context-awareness.cjs      # UserPromptSubmit: context >80%
├── scout-block.cjs                  # PreToolUse: enhanced with .ckignore
├── privacy-block.cjs                # PreToolUse: APPROVED: prefix flow
├── post-edit-simplify-reminder.cjs  # PostToolUse: file >150 lines
├── descriptive-name.cjs             # PreToolUse: kebab-case for new files
├── write-compact-marker.cjs         # PostToolUse: kebab-case for markdown
├── xcode-project-detector.cjs       # SessionStart: Xcode project info
├── swift-lint-reminder.cjs          # PostToolUse: SwiftLint after .swift
├── build-config-injector.cjs        # SubagentStart: xcodebuild commands
└── signing-guard.cjs                # PreToolUse: block dangerous signing ops
```

## Enhanced Features (NEW)

### scout-block.cjs Enhancements

1. **.ckignore Configuration** - Gitignore-style pattern file
   - Location: `.claude/.ckignore`
   - Supports negation patterns (!) for allowlisting
   - Supports glob patterns (**, *, etc.)

2. **Build Command Allowlist** - Allows build commands even with blocked paths
   - npm/pnpm/yarn/bun build, test, lint, dev, etc.
   - xcodebuild, xcrun, pod, fastlane
   - go, cargo, make, gradle, mvn, flutter, swift
   - docker, kubectl, terraform

3. **Broad Pattern Detection** - Blocks overly broad glob patterns
   - `**/*`, `*`, `*.js` at project root → BLOCKED
   - Suggests specific directories: `src/**/*.js`, `lib/**/*.ts`

4. **Bash Command Path Extraction** - Extracts paths from bash commands
   - Parses quoted strings, flags, shell operators
   - Excludes build keywords from path matching

### privacy-block.cjs Enhancements

1. **APPROVED: Prefix Flow** - User approval mechanism
   ```
   1. Read ".env" → BLOCKED
   2. Ask user for permission (AskUserQuestion)
   3. User approves
   4. bash cat ".env" → ALLOWED (Bash warns but doesn't block)
   ```

2. **Safe File Patterns** - Exempts template files
   - `.env.example`, `.env.sample`, `.env.template`

3. **JSON Prompt Marker** - Structured prompt for AskUserQuestion
   - `@@PRIVACY_PROMPT_START@@` / `@@PRIVACY_PROMPT_END@@`
   - Contains question, options, file info

4. **Mobile-specific Patterns** - iOS/Android sensitive files
   - `.p12`, `.mobileprovision`, `.cer` (code signing)
   - `keychain`, `ExportOptions.plist`

## Configuration

### .ckignore File

Create `.claude/.ckignore` to customize blocked patterns:

```gitignore
# iOS/macOS
DerivedData
Pods
Carthage

# JavaScript
node_modules
dist

# Allowlist specific paths
!Pods/MyLocalPod
!node_modules/@company/internal
```

### .ck.json File

Create `.claude/.ck.json` to toggle hooks:

```json
{
  "hooks": {
    "session-init": true,
    "scout-block": true,
    "privacy-block": true,
    "signing-guard": true,
    "swift-lint-reminder": false,
    "dev-rules-reminder": false
  }
}
```

## Testing

Run the test suite:

```bash
chmod +x tests/test-hooks-quick.sh
./tests/test-hooks-quick.sh
```

Manual tests:

```bash
# Test scout-block with DerivedData
echo '{"type":"PreToolUse","tool_name":"Read","tool_input":{"file_path":"/foo/DerivedData/bar"}}' | node src/platform/claude/hooks/scout-block.cjs

# Test privacy-block with .env
echo '{"type":"PreToolUse","tool_name":"Read","tool_input":{"file_path":"/path/.env"}}' | node src/platform/claude/hooks/privacy-block.cjs

# Test build command allowlist
echo '{"type":"PreToolUse","tool_name":"Bash","tool_input":{"command":"npm run build"}}' | node src/platform/claude/hooks/scout-block.cjs

# Test broad pattern detection
echo '{"type":"PreToolUse","tool_name":"Glob","tool_input":{"pattern":"**/*"}}' | node src/platform/claude/hooks/scout-block.cjs
```

## Blocked Directories (Default)

- `DerivedData` - Xcode build artifacts
- `Pods` - CocoaPods dependencies
- `Carthage` - Carthage dependencies
- `.swiftpm` - Swift Package Manager
- `Build` - Legacy build output
- `node_modules` - Node dependencies
- `dist`, `build` - Build outputs
- `.next`, `.nuxt` - Next.js/Nuxt.js
- `__pycache__`, `.venv` - Python
- `vendor`, `target` - Go/Rust
- `.git` - Version control
- `coverage` - Test coverage

## Privacy Patterns

Sensitive files blocked:
- `.env`, `.env.*` - Environment variables
- `.p12`, `.mobileprovision`, `.cer` - iOS certificates
- `.pem`, `.key` - Private keys
- `id_rsa`, `id_ed25519` - SSH keys
- `credentials`, `secrets` - Credential files
- `keychain`, `Keychain` - Keychain data

Safe patterns (allowed):
- `.env.example`, `.env.sample`, `.env.template`

## Dangerous Commands (signing-guard)

Blocked commands:
- `security delete-keychain`
- `security delete-identity`
- `codesign --remove`
- `rm -rf ~/Library/MobileDevice`
- `rm -rf ~/Library/Developer`
- `security delete-certificate`
- `xcrun altool --revoke`

## Implementation Details

### Fail-Open Design
All hooks wrap main logic in try-catch and always exit 0 on unexpected errors.

### Performance
- No external npm dependencies (vendor ignore.cjs)
- Target execution time: <100ms per hook

### Input/Output Format

Input (stdin):
```json
{
  "type": "PreToolUse",
  "tool_name": "Read",
  "tool_input": { "file_path": "..." }
}
```

Block output:
```json
{
  "hookSpecificOutput": {
    "decision": "block",
    "reason": "..."
  }
}
```

Context injection:
```json
{
  "hookSpecificOutput": {
    "additionalContext": "Markdown text..."
  }
}
```

## License

MIT - See main project LICENSE file
