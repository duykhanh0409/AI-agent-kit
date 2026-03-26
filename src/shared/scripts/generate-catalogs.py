#!/usr/bin/env python3
"""
Generate markdown catalogs for skills or commands
Usage: python3 generate-catalogs.py --skills
       python3 generate-catalogs.py --commands
"""

import os
import sys
import argparse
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


def scan_skills(skills_dir):
    """Scan skills directory and extract metadata"""
    skills = []
    skills_path = Path(skills_dir)

    if not skills_path.exists():
        print(f"Warning: Skills directory {skills_dir} not found", file=sys.stderr)
        return skills

    for skill_dir in sorted(skills_path.iterdir()):
        if skill_dir.is_dir():
            skill_md = skill_dir / "SKILL.md"
            if skill_md.exists():
                metadata = extract_frontmatter(skill_md)
                if metadata:
                    skills.append({
                        'name': metadata.get('name', skill_dir.name),
                        'description': metadata.get('description', 'No description'),
                        'version': metadata.get('version', '1.0.0'),
                        'path': str(skill_dir)
                    })

    return skills


def scan_commands(commands_dir):
    """Scan commands directory and extract metadata"""
    commands = []
    commands_path = Path(commands_dir)

    if not commands_path.exists():
        print(f"Warning: Commands directory {commands_dir} not found", file=sys.stderr)
        return commands

    for cmd_file in sorted(commands_path.glob("*.md")):
        if cmd_file.is_file():
            metadata = extract_frontmatter(cmd_file)
            if metadata:
                commands.append({
                    'name': metadata.get('name', cmd_file.stem),
                    'description': metadata.get('description', 'No description'),
                    'argument_hint': metadata.get('argument-hint', ''),
                    'path': str(cmd_file)
                })

    return commands


def generate_skills_catalog(skills):
    """Generate markdown catalog for skills"""
    output = ["# Skills Catalog\n"]

    if not skills:
        output.append("No skills found.\n")
        return "\n".join(output)

    output.append(f"Total skills: {len(skills)}\n")

    for skill in skills:
        output.append(f"## {skill['name']}")
        output.append(f"**Version:** {skill['version']}")
        output.append(f"**Description:** {skill['description']}")
        output.append(f"**Path:** `{skill['path']}`\n")

    return "\n".join(output)


def generate_commands_catalog(commands):
    """Generate markdown catalog for commands"""
    output = ["# Commands Catalog\n"]

    if not commands:
        output.append("No commands found.\n")
        return "\n".join(output)

    output.append(f"Total commands: {len(commands)}\n")

    for cmd in commands:
        output.append(f"## {cmd['name']}")
        output.append(f"**Description:** {cmd['description']}")
        if cmd['argument_hint']:
            output.append(f"**Arguments:** {cmd['argument_hint']}")
        output.append(f"**Path:** `{cmd['path']}`\n")

    return "\n".join(output)


def main():
    parser = argparse.ArgumentParser(description='Generate catalogs for skills or commands')
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument('--skills', action='store_true', help='Generate skills catalog')
    group.add_argument('--commands', action='store_true', help='Generate commands catalog')
    parser.add_argument('--base-dir', default=None, help='Base directory (defaults to script parent dir)')

    args = parser.parse_args()

    # Determine base directory
    if args.base_dir:
        base_dir = Path(args.base_dir)
    else:
        script_dir = Path(__file__).resolve().parent
        base_dir = script_dir.parent  # Go up to src/

    if args.skills:
        skills_dir = base_dir / "skills"
        skills = scan_skills(skills_dir)
        print(generate_skills_catalog(skills))
    elif args.commands:
        commands_dir = base_dir / "commands"
        commands = scan_commands(commands_dir)
        print(generate_commands_catalog(commands))


if __name__ == "__main__":
    main()
