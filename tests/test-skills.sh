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
  first_line=$(sed -n '1p' "$file")
  third_frontmatter=$(awk 'NR > 1 && /^---$/ { print NR; exit }' "$file")
  [ "$first_line" = "---" ] || { echo "FAIL: $file missing opening YAML frontmatter"; exit 1; }
  [ -n "$third_frontmatter" ] || { echo "FAIL: $file missing closing YAML frontmatter"; exit 1; }
  grep -q "^name: $skill$" "$file" || { echo "FAIL: $file name must match parent directory"; exit 1; }
  grep -q "^description:" "$file" || { echo "FAIL: $file missing description"; exit 1; }
  grep -q "^languages:" "$file" || { echo "FAIL: $file missing languages"; exit 1; }
  echo "  ✓ $skill"
done

actual_count=$(find .github/skills -mindepth 2 -maxdepth 2 -name 'SKILL.md' | wc -l | tr -d ' ')
if [ "$actual_count" -ne "${#skills[@]}" ]; then
  echo "FAIL: expected ${#skills[@]} skills, found $actual_count"
  find .github/skills -mindepth 2 -maxdepth 2 -name 'SKILL.md' | sort
  exit 1
fi

legacy_markers='\.claude|ClaudeKit|ios-ck|AskUserQuestion|Task tool|subagent_type|\$ARGUMENTS|src/mobile|src/shared|antigravity|codex'
if grep -R -E "$legacy_markers" .github/skills >/dev/null; then
  echo "FAIL: legacy non-Copilot marker found in skills"
  grep -R -n -E "$legacy_markers" .github/skills
  exit 1
fi

if find .github/skills -name 'SKILL.md' | grep -q 'android'; then
  echo "FAIL: Android skill leaked into Copilot kit"
  exit 1
fi

while IFS=: read -r file ref; do
  ref_path="${ref#Load: }"
  ref_path="${ref_path%%$'\r'}"
  if [ ! -f "$(dirname "$file")/$ref_path" ]; then
    echo "FAIL: $file references missing file $ref_path"
    exit 1
  fi
done < <(grep -R -n '^Load: references/' .github/skills/*/SKILL.md | sed 's/:[0-9]*:/:/')

echo "✓ All ${#skills[@]} iOS skills verified"
