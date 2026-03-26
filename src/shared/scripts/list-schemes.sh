#!/bin/bash
# List Xcode schemes from detected project
# Usage: ./list-schemes.sh [directory]
# Output: JSON array of scheme names

set -e

SEARCH_DIR="${1:-.}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Check if xcodebuild is available
if ! command -v xcodebuild &> /dev/null; then
    echo "[]"
    echo "Warning: xcodebuild not found" >&2
    exit 0
fi

# Detect Xcode project
PROJECT_JSON=$("$SCRIPT_DIR/detect-xcode-project.sh" "$SEARCH_DIR" 2>/dev/null || echo "{\"type\":\"none\"}")

PROJECT_TYPE=$(echo "$PROJECT_JSON" | python3 -c "import sys, json; print(json.load(sys.stdin).get('type', 'none'))")

if [ "$PROJECT_TYPE" = "none" ]; then
    echo "[]"
    echo "Warning: No Xcode project found" >&2
    exit 0
fi

PROJECT_PATH=$(echo "$PROJECT_JSON" | python3 -c "import sys, json; print(json.load(sys.stdin).get('path', ''))")

# Get schemes using xcodebuild -list
if [ "$PROJECT_TYPE" = "workspace" ]; then
    SCHEMES=$(xcodebuild -workspace "$PROJECT_PATH" -list 2>/dev/null | awk '/Schemes:/,0' | tail -n +2 | sed 's/^[[:space:]]*//')
else
    SCHEMES=$(xcodebuild -project "$PROJECT_PATH" -list 2>/dev/null | awk '/Schemes:/,0' | tail -n +2 | sed 's/^[[:space:]]*//')
fi

# Convert to JSON array
if [ -z "$SCHEMES" ]; then
    echo "[]"
else
    echo "$SCHEMES" | python3 -c "import sys, json; print(json.dumps([line.strip() for line in sys.stdin if line.strip()]))"
fi
