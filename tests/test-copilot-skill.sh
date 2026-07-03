#!/bin/bash
set -e

echo "=== Testing Copilot Skill Export ==="

node --check bin/export-copilot-skill.cjs
node --check bin/export-copilot-harness.cjs
echo "✓ Exporter syntax valid"

node bin/export-copilot-skill.cjs --help | grep -q -- "--project" || { echo "FAIL: Exporter help missing --project"; exit 1; }
node bin/export-copilot-skill.cjs --help | grep -q -- "--user" || { echo "FAIL: Exporter help missing --user"; exit 1; }
node bin/export-copilot-skill.cjs --help | grep -q -- "--pack" || { echo "FAIL: Exporter help missing --pack"; exit 1; }
echo "✓ Exporter help valid"

test -f src/platform/copilot/skills/agentic-engineering-kit/SKILL.md || { echo "FAIL: Copilot SKILL.md missing"; exit 1; }
grep -q "^name: agentic-engineering-kit" src/platform/copilot/skills/agentic-engineering-kit/SKILL.md || { echo "FAIL: Copilot skill name missing"; exit 1; }
grep -q "^description:" src/platform/copilot/skills/agentic-engineering-kit/SKILL.md || { echo "FAIL: Copilot skill description missing"; exit 1; }
echo "✓ Copilot skill metadata valid"

tmp_dir=$(mktemp -d)
node bin/export-copilot-skill.cjs --dest "$tmp_dir/agentic-engineering-kit" >/tmp/copilot-skill-export-output.txt
test -f "$tmp_dir/agentic-engineering-kit/SKILL.md" || { echo "FAIL: Exported SKILL.md missing"; exit 1; }
test -f "$tmp_dir/agentic-engineering-kit/references/red-team-layer.md" || { echo "FAIL: Exported references missing"; exit 1; }
grep -q "exported" /tmp/copilot-skill-export-output.txt || { echo "FAIL: Exporter output missing"; exit 1; }
echo "✓ Copilot meta skill exports"

node bin/export-copilot-skill.cjs --dest "$tmp_dir/full" --pack ios >/tmp/copilot-skills-export-output.txt
test -f "$tmp_dir/full/ios-architecture/SKILL.md" || { echo "FAIL: Exported iOS skill missing"; exit 1; }
test -f "$tmp_dir/full/xcode-build/SKILL.md" || { echo "FAIL: Exported xcode-build skill missing"; exit 1; }
test -f "$tmp_dir/full/ai-red-team/SKILL.md" || { echo "FAIL: Exported shared red team skill missing"; exit 1; }
grep -q "exported" /tmp/copilot-skills-export-output.txt || { echo "FAIL: Pack exporter output missing"; exit 1; }
echo "✓ Copilot iOS skills pack exports"

node bin/export-copilot-harness.cjs --dest "$tmp_dir/harness" --skills-pack ios >/tmp/copilot-harness-export-output.txt
test -f "$tmp_dir/harness/skills/ios-architecture/SKILL.md" || { echo "FAIL: Harness exported skills missing"; exit 1; }
test ! -e "$tmp_dir/harness/skills/android-architecture" || { echo "FAIL: Harness should not export Android skills in ios pack"; exit 1; }
test -f "$tmp_dir/harness/agents/planner.agent.md" || { echo "FAIL: Harness exported agent missing"; exit 1; }
test -f "$tmp_dir/harness/agents/brainstormer.agent.md" || { echo "FAIL: Harness exported brainstormer agent missing"; exit 1; }
test -f "$tmp_dir/harness/agents/ios-xcode-build-signing-and-dependency-troubleshooting.agent.md" || { echo "FAIL: Harness exported iOS source agent missing"; exit 1; }
test ! -e "$tmp_dir/harness/agents/android-gradle-doctor.agent.md" || { echo "FAIL: Harness should not export Android agents in ios pack"; exit 1; }
test -f "$tmp_dir/harness/instructions/agentic-policy.instructions.md" || { echo "FAIL: Harness exported instructions missing"; exit 1; }
test ! -e "$tmp_dir/harness/instructions/mobile-android.instructions.md" || { echo "FAIL: Harness should not export Android instructions in ios pack"; exit 1; }
test -f "$tmp_dir/harness/prompts/cook.prompt.md" || { echo "FAIL: Harness exported prompt missing"; exit 1; }
test -f "$tmp_dir/harness/prompts/brainstorm.prompt.md" || { echo "FAIL: Harness exported shared command prompt missing"; exit 1; }
test -f "$tmp_dir/harness/prompts/ios-build.prompt.md" || { echo "FAIL: Harness exported iOS command prompt missing"; exit 1; }
test ! -e "$tmp_dir/harness/prompts/android-build.prompt.md" || { echo "FAIL: Harness should not export Android prompts in ios pack"; exit 1; }
grep -q 'name: "brainstorm"' "$tmp_dir/harness/prompts/brainstorm.prompt.md" || { echo "FAIL: brainstorm prompt missing name"; exit 1; }
grep -q 'agent: "Brainstormer"' "$tmp_dir/harness/prompts/brainstorm.prompt.md" || { echo "FAIL: brainstorm prompt missing agent"; exit 1; }
grep -q "exported" /tmp/copilot-harness-export-output.txt || { echo "FAIL: Harness exporter output missing"; exit 1; }
test -f "$tmp_dir/harness/hooks/security.json" || { echo "FAIL: Harness exported hooks missing"; exit 1; }
test -f "$tmp_dir/harness/hooks/scripts/security-guard.cjs" || { echo "FAIL: Harness exported hook scripts missing"; exit 1; }
echo "✓ Copilot harness exports"

echo ""
echo "=== Copilot Skill Tests Complete ==="
