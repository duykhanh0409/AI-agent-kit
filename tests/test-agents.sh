#!/bin/bash
set -euo pipefail

echo "=== Testing Copilot Custom Agents ==="

agents=(ios-planner ios-developer ios-tester ios-reviewer ios-build-doctor)

for agent in "${agents[@]}"; do
  file=".github/agents/$agent.agent.md"
  test -f "$file" || { echo "FAIL: missing agent $file"; exit 1; }
  grep -q "^name: \"$agent\"" "$file" || { echo "FAIL: $file missing matching name"; exit 1; }
  grep -q "^description:" "$file" || { echo "FAIL: $file missing description"; exit 1; }
  grep -q "^model:" "$file" || { echo "FAIL: $file missing model routing"; exit 1; }
  grep -q "^tools:" "$file" || { echo "FAIL: $file missing tools"; exit 1; }
  echo "  ✓ $agent"
done

echo "✓ All Copilot agents are present"
