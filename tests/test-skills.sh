#!/bin/bash
set -e

echo "=== Testing Shared Skills ==="

SHARED_SKILLS=(
  brainstorm skill-creator find-skills ai-red-team
)

for skill in "${SHARED_SKILLS[@]}"; do
  if [ -f "src/shared/skills/$skill/SKILL.md" ]; then
    echo "  ✓ Shared: $skill"
  else
    echo "  ✗ FAIL: Shared skill $skill/SKILL.md missing"
    exit 1
  fi
done

echo "✓ All ${#SHARED_SKILLS[@]} shared skills verified"

echo ""
echo "=== Testing iOS Skills ==="

IOS_SKILLS=(
  xcode-build ios-architecture ios-testing ios-debugging swift-patterns
  fastlane-automation spm-management cocoapods-management ios-security networking-layer
  swiftui-components uikit-patterns core-data-realm accessibility app-store-submission
  ios-ck-help ui-ux-pro-max
)

for skill in "${IOS_SKILLS[@]}"; do
  if [ -f "src/mobile/ios/skills/$skill/SKILL.md" ]; then
    echo "  ✓ iOS: $skill"
  else
    echo "  ✗ FAIL: iOS skill $skill/SKILL.md missing"
    exit 1
  fi
done

for skill_file in src/mobile/ios/skills/*/SKILL.md; do
  if ! grep -q "^---$" "$skill_file" 2>/dev/null; then
    echo "  ✗ FAIL: $skill_file missing YAML frontmatter"
    exit 1
  fi
done

echo "✓ All 17 iOS skills verified"

echo ""
echo "=== Testing Android Skills ==="

ANDROID_SKILLS=(
  android-architecture android-testing android-debugging android-security
  gradle-management jetpack-compose-components android-xml-layouts
  google-play-submission kotlin-patterns room-database
)

for skill in "${ANDROID_SKILLS[@]}"; do
  if [ -f "src/mobile/android/skills/$skill/SKILL.md" ]; then
    echo "  ✓ Android: $skill"
  else
    echo "  ✗ FAIL: Android skill $skill/SKILL.md missing"
    exit 1
  fi
done

for skill_file in src/mobile/android/skills/*/SKILL.md; do
  if ! grep -q "^---$" "$skill_file" 2>/dev/null; then
    echo "  ✗ FAIL: $skill_file missing YAML frontmatter"
    exit 1
  fi
done

echo "✓ All 10 Android skills verified"

echo ""
echo "=== Skills Test Summary ==="
shared_count=$(find src/shared/skills -name "SKILL.md" 2>/dev/null | wc -l | tr -d ' ')
ios_count=$(find src/mobile/ios/skills -name "SKILL.md" 2>/dev/null | wc -l | tr -d ' ')
android_count=$(find src/mobile/android/skills -name "SKILL.md" 2>/dev/null | wc -l | tr -d ' ')
echo "  Shared skills: $shared_count"
echo "  iOS skills: $ios_count"
echo "  Android skills: $android_count"
echo "  Total: $((shared_count + ios_count + android_count))"
