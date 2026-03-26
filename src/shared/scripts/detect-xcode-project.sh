#!/bin/bash
# Detect Xcode workspace or project in directory
# Usage: ./detect-xcode-project.sh [directory]
# Output: JSON with type, path, name
# Exit 0 on found, exit 1 on none

set -e

SEARCH_DIR="${1:-.}"

# Search for workspace first (maxdepth 2)
WORKSPACE=$(find "$SEARCH_DIR" -maxdepth 2 -name "*.xcworkspace" -type d | head -n 1)

if [ -n "$WORKSPACE" ]; then
    NAME=$(basename "$WORKSPACE" .xcworkspace)
    echo "{\"type\":\"workspace\",\"path\":\"$WORKSPACE\",\"name\":\"$NAME\"}"
    exit 0
fi

# Search for project if no workspace found
PROJECT=$(find "$SEARCH_DIR" -maxdepth 2 -name "*.xcodeproj" -type d | head -n 1)

if [ -n "$PROJECT" ]; then
    NAME=$(basename "$PROJECT" .xcodeproj)
    echo "{\"type\":\"project\",\"path\":\"$PROJECT\",\"name\":\"$NAME\"}"
    exit 0
fi

# Nothing found
echo "{\"type\":\"none\",\"path\":\"\",\"name\":\"\"}"
exit 1
