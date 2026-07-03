#!/bin/bash
set -e

echo "=== Testing Harness Runtime ==="

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

node --check "$REPO_ROOT/src/harness/cli.cjs"
node --check "$REPO_ROOT/src/harness/runtime/workflow-runner.cjs"
node --check "$REPO_ROOT/src/harness/runtime/policy-engine.cjs"
echo "✓ Harness syntax valid"

node "$REPO_ROOT/src/harness/cli.cjs" show cook | grep -q '"name": "cook"' || { echo "FAIL: cook workflow missing"; exit 1; }
node "$REPO_ROOT/src/harness/cli.cjs" show redteam | grep -q '"name": "redteam"' || { echo "FAIL: redteam workflow missing"; exit 1; }
echo "✓ Harness workflows load"

for schema in workflow run-state finding; do
  if [ ! -f "$REPO_ROOT/src/harness/schemas/$schema.schema.json" ]; then
    echo "FAIL: $schema schema missing"
    exit 1
  fi
done
echo "✓ Harness schemas exist"

tmp_dir=$(mktemp -d)
(
  cd "$tmp_dir"
  node "$REPO_ROOT/src/harness/cli.cjs" dry-run cook "fixture task" >/tmp/harness-test-output.txt
)

grep -q "dry-run completed: cook" /tmp/harness-test-output.txt || { echo "FAIL: harness dry-run did not complete"; exit 1; }
find "$tmp_dir/.agentic/runs" -name "run.json" | grep -q "run.json" || { echo "FAIL: run.json not created"; exit 1; }
find "$tmp_dir/.agentic/runs" -path "*/reports/summary.md" | grep -q "summary.md" || { echo "FAIL: summary.md not created"; exit 1; }
echo "✓ Harness dry-run creates artifacts"

echo ""
echo "=== Harness Tests Complete ==="
