#!/bin/bash
set -e

echo "=== Testing Claude Hooks (syntax check) ==="

hook_count=0
for hook in src/platform/claude/hooks/*.cjs; do
  if [ -f "$hook" ]; then
    node --check "$hook" 2>/dev/null || { echo "  ✗ FAIL: $hook has syntax errors"; exit 1; }
    echo "  ✓ $(basename "$hook")"
    ((hook_count++))
  fi
done

# Check lib hooks too
if [ -d "src/platform/claude/hooks/lib" ]; then
  for hook in src/platform/claude/hooks/lib/*.cjs; do
    if [ -f "$hook" ]; then
      node --check "$hook" 2>/dev/null || { echo "  ✗ FAIL: $hook has syntax errors"; exit 1; }
      echo "  ✓ lib/$(basename "$hook")"
      ((hook_count++))
    fi
  done
fi

echo ""
echo "✓ All $hook_count hooks pass syntax check"
