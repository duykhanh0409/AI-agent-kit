#!/bin/bash
set -euo pipefail

echo "=== Testing iOS Copilot Kit Structure ==="

dirs=(
  ".github/instructions"
  ".github/prompts"
  ".github/agents"
  ".github/skills"
  "bin"
  "tests"
)

for dir in "${dirs[@]}"; do
  test -d "$dir" || { echo "FAIL: missing directory $dir"; exit 1; }
  echo "  ✓ $dir"
done

files=(
  ".github/copilot-instructions.md"
  ".github/prompts/brainstorm.prompt.md"
  ".github/prompts/plan.prompt.md"
  ".github/prompts/cook.prompt.md"
  ".github/prompts/fix.prompt.md"
  ".github/prompts/review.prompt.md"
  ".github/agents/ios-planner.agent.md"
  ".github/agents/ios-developer.agent.md"
  ".github/agents/ios-tester.agent.md"
  ".github/agents/ios-reviewer.agent.md"
  ".github/agents/ios-build-doctor.agent.md"
  "bin/install.cjs"
  "bin/uninstall.cjs"
  "package.json"
  "README.md"
  "AGENTS.md"
)

for file in "${files[@]}"; do
  test -f "$file" || { echo "FAIL: missing file $file"; exit 1; }
  echo "  ✓ $file"
done

if [ -d "src/mobile/android" ] || [ -d "src/platform/claude" ] || [ -d "src/platform/codex" ] || [ -d "src/platform/antigravity" ]; then
  echo "FAIL: legacy Android or non-Copilot platform directories remain"
  exit 1
fi

echo ""
echo "=== Structure Summary ==="
echo "  Prompts: $(find .github/prompts -name '*.prompt.md' | wc -l | tr -d ' ')"
echo "  Agents: $(find .github/agents -name '*.agent.md' | wc -l | tr -d ' ')"
echo "  Skills: $(find .github/skills -name 'SKILL.md' | wc -l | tr -d ' ')"
