#!/bin/bash
set -euo pipefail

echo "=== Testing Copilot Prompt Files ==="

prompts=(brainstorm plan cook fix review)

for prompt in "${prompts[@]}"; do
  file=".github/prompts/$prompt.prompt.md"
  test -f "$file" || { echo "FAIL: missing prompt $file"; exit 1; }
  grep -q "^name: \"$prompt\"" "$file" || { echo "FAIL: $file missing matching name"; exit 1; }
  grep -q "^description:" "$file" || { echo "FAIL: $file missing description"; exit 1; }
  grep -q "^agent:" "$file" || { echo "FAIL: $file missing agent"; exit 1; }
  grep -q "^model:" "$file" || { echo "FAIL: $file missing model routing"; exit 1; }
  echo "  ✓ /$prompt"
done

echo "✓ All Copilot prompts are present"
