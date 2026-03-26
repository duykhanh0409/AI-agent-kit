#!/bin/bash
set -e

echo "=== Testing Universal Installer ==="

# Test help
echo ""
echo "--- Testing --help flag ---"
node bin/install.cjs --help | grep -q "Usage:" || { echo "FAIL: Help missing usage"; exit 1; }
node bin/install.cjs --help | grep -q "platform" || { echo "FAIL: Help missing platform option"; exit 1; }
echo "✓ Help output correct"

# Test installer script syntax
echo ""
echo "--- Testing installer syntax ---"
node --check bin/install.cjs || { echo "FAIL: install.cjs has syntax errors"; exit 1; }
echo "✓ install.cjs syntax valid"

# Test uninstaller script syntax
echo ""
echo "--- Testing uninstaller syntax ---"
node --check bin/uninstall.cjs || { echo "FAIL: uninstall.cjs has syntax errors"; exit 1; }
echo "✓ uninstall.cjs syntax valid"

# Test uninstaller help
echo ""
echo "--- Testing uninstaller --help flag ---"
node bin/uninstall.cjs --help | grep -q "Usage:" || { echo "FAIL: Uninstall help missing usage"; exit 1; }
echo "✓ Uninstaller help output correct"

echo ""
echo "=== Installer Tests Complete ==="
echo "Note: Full install/uninstall tests require a clean environment."
echo "Run manually with: node bin/install.cjs --ai-platform claude --platform both -y"
