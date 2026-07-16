#!/bin/bash
set -euo pipefail

echo "=== Testing iOS Copilot Installer ==="

node --check bin/install.cjs
node --check bin/uninstall.cjs

node bin/install.cjs --help | grep -q "iOS Copilot Kit Installer"
node bin/uninstall.cjs --help | grep -q "iOS Copilot Kit Uninstaller"

tmpdir="$(mktemp -d)"
node bin/install.cjs --target "$tmpdir" -y

test -f "$tmpdir/AGENTS.md"
test -f "$tmpdir/.github/copilot-instructions.md"
test -f "$tmpdir/.github/prompts/cook.prompt.md"
test -f "$tmpdir/.github/agents/ios-planner.agent.md"
test -f "$tmpdir/.github/skills/xcode-build/SKILL.md"
test -f "$tmpdir/.ios-copilot-kit.json"

node bin/uninstall.cjs --target "$tmpdir"
test ! -f "$tmpdir/.ios-copilot-kit.json"

echo "✓ Installer and uninstaller verified"
