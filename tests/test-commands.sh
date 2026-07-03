#!/bin/bash
set -e

echo "=== Testing Shared Commands ==="

SHARED_COMMANDS=(
  cook cook-auto cook-auto-fast cook-auto-parallel
  plan plan-fast plan-hard plan-validate plan-archive
  code code-auto code-parallel code-no-test
  review-codebase review-codebase-parallel
  git-cm git-cp git-merge git-pr
  docs-summarize docs-update docs-init
  scout scout-ext debug ask watzup
  coding-level
  journal
  redteam redteam-agent redteam-prompt redteam-mcp redteam-report
)

for cmd in "${SHARED_COMMANDS[@]}"; do
  if [ -f "src/shared/commands/$cmd.md" ]; then
    echo "  ✓ Shared: $cmd"
  else
    echo "  ✗ FAIL: Shared command $cmd.md missing"
    exit 1
  fi
done

echo ""
echo "=== Testing iOS Commands ==="

IOS_COMMANDS=(
  build test fix lint arch preview deploy sign
  fix-fast fix-hard fix-parallel fix-ui fix-ci
  ios-ck-help ios-ck-help-search-skills-commands-agents
)

for cmd in "${IOS_COMMANDS[@]}"; do
  if [ -f "src/mobile/ios/commands/$cmd.md" ]; then
    echo "  ✓ iOS: $cmd"
  else
    echo "  ✗ FAIL: iOS command $cmd.md missing"
    exit 1
  fi
done

echo ""
echo "=== Testing Android Commands ==="

ANDROID_COMMANDS=(
  build test lint fix deploy sign arch preview debug
  fix-ci fix-fast fix-hard fix-parallel fix-ui
  android-help
)

for cmd in "${ANDROID_COMMANDS[@]}"; do
  if [ -f "src/mobile/android/commands/$cmd.md" ]; then
    echo "  ✓ Android: $cmd"
  else
    echo "  ✗ FAIL: Android command $cmd.md missing"
    exit 1
  fi
done

echo ""
echo "=== Verifying Command Frontmatter ==="

# Check shared commands have description
for cmd_file in src/shared/commands/*.md; do
  if ! grep -q "description:" "$cmd_file" 2>/dev/null; then
    echo "  ✗ FAIL: $cmd_file missing description"
    exit 1
  fi
done

# Check iOS commands have description
for cmd_file in src/mobile/ios/commands/*.md; do
  if ! grep -q "description:" "$cmd_file" 2>/dev/null; then
    echo "  ✗ FAIL: $cmd_file missing description"
    exit 1
  fi
done

# Check Android commands have description
for cmd_file in src/mobile/android/commands/*.md; do
  if ! grep -q "description:" "$cmd_file" 2>/dev/null; then
    echo "  ✗ FAIL: $cmd_file missing description"
    exit 1
  fi
done

echo "✓ All commands have valid frontmatter"

echo ""
echo "=== Commands Test Summary ==="
shared_count=$(find src/shared/commands -name "*.md" 2>/dev/null | wc -l | tr -d ' ')
ios_count=$(find src/mobile/ios/commands -name "*.md" 2>/dev/null | wc -l | tr -d ' ')
android_count=$(find src/mobile/android/commands -name "*.md" 2>/dev/null | wc -l | tr -d ' ')
echo "  Shared commands: $shared_count"
echo "  iOS commands: $ios_count"
echo "  Android commands: $android_count"
echo "  Total: $((shared_count + ios_count + android_count))"
