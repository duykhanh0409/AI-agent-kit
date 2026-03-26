#!/bin/bash
# Test statusline rendering - syntax checks, render test, error fallback

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
STATUSLINE_DIR="$SCRIPT_DIR/../src/platform/claude/statusline"
STATUSLINE="$STATUSLINE_DIR/statusline.cjs"
PASS=0
FAIL=0

check() {
  local name="$1" expected="$2" actual="$3"
  # Strip ANSI escape codes for matching
  local stripped
  stripped=$(printf '%s' "$actual" | sed $'s/\x1b\\[[0-9;]*m//g')
  if echo "$stripped" | grep -q "$expected"; then
    echo "PASS: $name"
    ((PASS++))
  else
    echo "FAIL: $name (expected '$expected' in output)"
    echo "  Got: $actual"
    ((FAIL++))
  fi
}

# === Syntax Checks ===
echo "=== Syntax Checks ==="
for f in statusline.cjs lib/colors.cjs lib/transcript-parser.cjs lib/config-counter.cjs; do
  if node -c "$STATUSLINE_DIR/$f" 2>&1; then
    echo "PASS: $f syntax"
    ((PASS++))
  else
    echo "FAIL: $f syntax"
    ((FAIL++))
  fi
done

# === Fallback Test (bad JSON → graceful fallback) ===
echo ""
echo "=== Fallback Test ==="
OUT=$(echo "invalid json" | node "$STATUSLINE" 2>/dev/null)
check "Fallback on bad JSON" "📁" "$OUT"

# === Render Test (valid JSON input, NO_COLOR to strip ANSI) ===
INPUT='{"workspace":{"current_dir":"/tmp/test"},"model":{"display_name":"Test Model"},"context_window":{"current_usage":{"input_tokens":10000},"context_window_size":200000}}'

echo ""
echo "=== Render Test ==="
OUT=$(echo "$INPUT" | NO_COLOR=1 node "$STATUSLINE" 2>/dev/null)
check "Contains model name" "Test Model" "$OUT"
check "Contains directory" "test" "$OUT"

# === Summary ===
echo ""
echo "=== Summary: $PASS passed, $FAIL failed ==="
[ "$FAIL" -eq 0 ] && exit 0 || exit 1
