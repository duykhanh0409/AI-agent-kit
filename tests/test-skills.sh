#!/bin/bash
set -euo pipefail

echo "=== Testing iOS Copilot Skills ==="

skills=(
  accessibility
  app-store-submission
  cocoapods-management
  core-data-realm
  fastlane-automation
  ios-architecture
  ios-debugging
  ios-security
  ios-testing
  networking-layer
  spm-management
  swift-patterns
  swiftui-components
  uikit-patterns
  xcode-build
)

for skill in "${skills[@]}"; do
  file=".github/skills/$skill/SKILL.md"
  test -f "$file" || { echo "FAIL: missing skill $file"; exit 1; }
  grep -q "^name: $skill$" "$file" || { echo "FAIL: $file name must match parent directory"; exit 1; }
  grep -q "^description:" "$file" || { echo "FAIL: $file missing description"; exit 1; }
  echo "  ✓ $skill"
done

if find .github/skills -name 'SKILL.md' | grep -q 'android'; then
  echo "FAIL: Android skill leaked into Copilot kit"
  exit 1
fi

actual_count=$(find .github/skills -mindepth 2 -maxdepth 2 -name 'SKILL.md' | wc -l | tr -d ' ')
if [ "$actual_count" -ne "${#skills[@]}" ]; then
  echo "FAIL: expected ${#skills[@]} skills, found $actual_count"
  find .github/skills -mindepth 2 -maxdepth 2 -name 'SKILL.md' | sort
  exit 1
fi

echo "✓ All ${#skills[@]} iOS skills verified"
