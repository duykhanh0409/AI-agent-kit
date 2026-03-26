#!/bin/bash
# Quick test for enhanced hooks

HOOKS_DIR="$(dirname "$0")/../src/platform/claude/hooks"

echo "=== Testing scout-block.cjs ==="

echo "Test 1: Block DerivedData (absolute path)"
echo '{"type":"PreToolUse","tool_name":"Read","tool_input":{"file_path":"/foo/DerivedData/bar"}}' | node "$HOOKS_DIR/scout-block.cjs" 2>&1
echo "Exit: $?"
echo

echo "Test 2: Block node_modules (relative path)"
echo '{"type":"PreToolUse","tool_name":"Read","tool_input":{"file_path":"src/node_modules/test.js"}}' | node "$HOOKS_DIR/scout-block.cjs" 2>&1
echo "Exit: $?"
echo

echo "Test 3: Allow npm build command"
echo '{"type":"PreToolUse","tool_name":"Bash","tool_input":{"command":"npm run build"}}' | node "$HOOKS_DIR/scout-block.cjs" 2>&1
echo "Exit: $?"
echo

echo "Test 4: Allow xcodebuild command"
echo '{"type":"PreToolUse","tool_name":"Bash","tool_input":{"command":"xcodebuild -workspace App.xcworkspace"}}' | node "$HOOKS_DIR/scout-block.cjs" 2>&1
echo "Exit: $?"
echo

echo "Test 5: Block broad pattern **/*"
echo '{"type":"PreToolUse","tool_name":"Glob","tool_input":{"pattern":"**/*"}}' | node "$HOOKS_DIR/scout-block.cjs" 2>&1
echo "Exit: $?"
echo

echo "=== Testing privacy-block.cjs ==="

echo "Test 6: Block .env file"
echo '{"type":"PreToolUse","tool_name":"Read","tool_input":{"file_path":"/path/.env"}}' | node "$HOOKS_DIR/privacy-block.cjs" 2>&1
echo "Exit: $?"
echo

echo "Test 7: Allow .env.example (safe pattern)"
echo '{"type":"PreToolUse","tool_name":"Read","tool_input":{"file_path":"/path/.env.example"}}' | node "$HOOKS_DIR/privacy-block.cjs" 2>&1
echo "Exit: $?"
echo

echo "Test 8: Block .p12 certificate"
echo '{"type":"PreToolUse","tool_name":"Read","tool_input":{"file_path":"certs/distribution.p12"}}' | node "$HOOKS_DIR/privacy-block.cjs" 2>&1
echo "Exit: $?"
echo

echo "=== All tests completed ==="
