#!/usr/bin/env python3
"""
Scan skills directory and output JSON array of skill metadata
Usage: python3 scan-skills.py [skills_directory]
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


def scan_skills(skills_dir):
    """Scan skills directory and return list of skill metadata"""
    skills = []
    skills_path = Path(skills_dir)

    if not skills_path.exists():
        print(f"Error: Skills directory {skills_dir} not found", file=sys.stderr)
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
                        'path': str(skill_dir.absolute())
                    })

    return skills


def main():
    # Get skills directory from argument or use default
    if len(sys.argv) > 1:
        skills_dir = sys.argv[1]
    else:
        script_dir = Path(__file__).resolve().parent
        skills_dir = script_dir.parent / "skills"

    skills = scan_skills(skills_dir)
    print(json.dumps(skills, indent=2))


if __name__ == "__main__":
    main()
