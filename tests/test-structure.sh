#!/bin/bash
set -e

echo "=== Testing Directory Structure ==="

# Check main directories exist
dirs=(
  "src/shared/commands"
  "src/shared/scripts"
  "src/shared/docs"
  "src/shared/output-styles"
  "src/shared/rules"
  "src/harness"
  "src/harness/runtime"
  "src/harness/adapters"
  "src/harness/workflows"
  "src/platform/claude"
  "src/platform/claude/hooks"
  "src/platform/codex"
  "src/platform/copilot"
  "src/platform/copilot/skills"
  "src/platform/copilot/hooks"
  "src/platform/antigravity"
  "src/platform/antigravity/workflows"
  "src/mobile/ios/skills"
  "src/mobile/ios/agents"
  "src/mobile/ios/commands"
  "src/mobile/ios/rules"
  "src/mobile/ios/workflows"
  "src/mobile/android/skills"
  "src/mobile/android/agents"
  "src/mobile/android/commands"
  "src/mobile/android/rules"
  "src/mobile/android/workflows"
)

for dir in "${dirs[@]}"; do
  if [ -d "$dir" ]; then
    echo "  ✓ $dir"
  else
    echo "  ✗ FAIL: Directory $dir missing"
    exit 1
  fi
done

echo "✓ All directories exist"

echo ""
echo "=== Testing Platform Files ==="

# Check platform-specific files
files=(
  "src/platform/claude/CLAUDE.md"
  "src/platform/claude/.ck.json.template"
  "src/platform/codex/AGENTS.md"
  "src/platform/codex/codex-config.toml.template"
  "src/platform/antigravity/GEMINI.md"
  "bin/install.cjs"
  "bin/uninstall.cjs"
  "bin/export-copilot-skill.cjs"
  "bin/export-copilot-harness.cjs"
  "src/harness/cli.cjs"
  "package.json"
)

for file in "${files[@]}"; do
  if [ -f "$file" ]; then
    echo "  ✓ $file"
  else
    echo "  ✗ FAIL: File $file missing"
    exit 1
  fi
done

echo "✓ All platform files exist"

echo ""
echo "=== Testing Antigravity Workflows ==="

ag_workflows=(
  "build.md"
  "test.md"
  "lint.md"
  "fix.md"
  "deploy.md"
  "review.md"
)

for wf in "${ag_workflows[@]}"; do
  if [ -f "src/platform/antigravity/workflows/$wf" ]; then
    echo "  ✓ $wf"
  else
    echo "  ✗ FAIL: Antigravity workflow $wf missing"
    exit 1
  fi
done

echo "✓ All Antigravity workflows exist"

echo ""
echo "=== Testing Package.json ==="

# Verify package name
grep -q '"tpp-mobile-agentic-kit"' package.json || { echo "FAIL: Package name incorrect"; exit 1; }
echo "✓ Package name: tpp-mobile-agentic-kit"

# Verify bin entries
grep -q '"tpp-mobile-agentic-kit-install"' package.json || { echo "FAIL: Install bin entry missing"; exit 1; }
grep -q '"tpp-mobile-agentic-kit-uninstall"' package.json || { echo "FAIL: Uninstall bin entry missing"; exit 1; }
grep -q '"agentic-harness"' package.json || { echo "FAIL: Harness bin entry missing"; exit 1; }
echo "✓ Bin entries correct"

echo ""
echo "=== File Count Summary ==="
total_files=$(find . -type f -not -path "./.git/*" | wc -l | tr -d ' ')
ios_skills=$(find src/mobile/ios/skills -name "SKILL.md" 2>/dev/null | wc -l | tr -d ' ')
android_skills=$(find src/mobile/android/skills -name "SKILL.md" 2>/dev/null | wc -l | tr -d ' ')
ios_agents=$(find src/mobile/ios/agents -name "*.md" 2>/dev/null | wc -l | tr -d ' ')
android_agents=$(find src/mobile/android/agents -name "*.md" 2>/dev/null | wc -l | tr -d ' ')

echo "  Total files: $total_files"
echo "  iOS skills: $ios_skills"
echo "  Android skills: $android_skills"
echo "  iOS agents: $ios_agents"
echo "  Android agents: $android_agents"

echo ""
echo "=== Structure Tests Complete ==="
