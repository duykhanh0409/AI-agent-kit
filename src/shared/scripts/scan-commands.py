#!/usr/bin/env python3
"""
Scan commands directory and output JSON array of command metadata
Usage: python3 scan-commands.py [commands_directory]
"""

import os
import sys
import json
import re
from pathlib import Path
import yaml


def extract_frontmatter(file_path):
    """Extract YAML frontmatter from markdown file"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()

        # Match YAML frontmatter between --- delimiters
        match = re.match(r'^---\s*\n(.*?)\n---\s*\n', content, re.DOTALL)
        if match:
            frontmatter_text = match.group(1)
            return yaml.safe_load(frontmatter_text)
        return {}
    except Exception as e:
        print(f"Warning: Failed to parse {file_path}: {e}", file=sys.stderr)
        return {}


def scan_commands(commands_dir):
    """Scan commands directory and return list of command metadata"""
    commands = []
    commands_path = Path(commands_dir)

    if not commands_path.exists():
        print(f"Error: Commands directory {commands_dir} not found", file=sys.stderr)
        return commands

    for cmd_file in sorted(commands_path.glob("*.md")):
        if cmd_file.is_file():
            metadata = extract_frontmatter(cmd_file)
            if metadata:
                commands.append({
                    'name': metadata.get('name', cmd_file.stem),
                    'description': metadata.get('description', 'No description'),
                    'argument_hint': metadata.get('argument-hint', ''),
                    'path': str(cmd_file.absolute())
                })

    return commands


def main():
    # Get commands directory from argument or use default
    if len(sys.argv) > 1:
        commands_dir = sys.argv[1]
    else:
        script_dir = Path(__file__).resolve().parent
        commands_dir = script_dir.parent / "commands"

    commands = scan_commands(commands_dir)
    print(json.dumps(commands, indent=2))


if __name__ == "__main__":
    main()
