#!/usr/bin/env python3
"""
Interactive help system for iOS ClaudeKit.
Parses SKILL.md, command .md, and agent .md files.
Extracts YAML frontmatter and provides formatted help output.
"""

import os
import sys
from pathlib import Path


def parse_yaml_frontmatter(content):
    """Extract YAML frontmatter from markdown content."""
    if not content.startswith('---'):
        return {}

    parts = content.split('---', 2)
    if len(parts) < 3:
        return {}

    yaml_content = parts[1].strip()
    metadata = {}

    for line in yaml_content.split('\n'):
        line = line.strip()
        if ':' in line and not line.startswith('#'):
            key, value = line.split(':', 1)
            key = key.strip()
            value = value.strip().strip('"\'')
            metadata[key] = value

    return metadata


def read_file_safe(filepath):
    """Safely read file content."""
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            return f.read()
    except Exception:
        return ""


def collect_skills(base_path):
    """Collect all skills from src/skills/*/SKILL.md."""
    skills = []
    skills_dir = base_path / "src" / "skills"

    if not skills_dir.exists():
        return skills

    for skill_dir in skills_dir.iterdir():
        if skill_dir.is_dir():
            skill_file = skill_dir / "SKILL.md"
            if skill_file.exists():
                content = read_file_safe(skill_file)
                metadata = parse_yaml_frontmatter(content)
                if metadata.get('name') or metadata.get('description'):
                    skills.append({
                        'name': metadata.get('name', skill_dir.name),
                        'description': metadata.get('description', ''),
                        'version': metadata.get('version', '1.0.0')
                    })

    return sorted(skills, key=lambda x: x['name'])


def collect_commands(base_path):
    """Collect all commands from src/commands/*.md."""
    commands = []
    commands_dir = base_path / "src" / "commands"

    if not commands_dir.exists():
        return commands

    for cmd_file in commands_dir.glob("*.md"):
        if cmd_file.name != "README.md":
            content = read_file_safe(cmd_file)
            metadata = parse_yaml_frontmatter(content)
            cmd_name = cmd_file.stem
            if metadata.get('description'):
                commands.append({
                    'name': cmd_name,
                    'description': metadata.get('description', ''),
                    'argument_hint': metadata.get('argument-hint', '')
                })

    return sorted(commands, key=lambda x: x['name'])


def collect_agents(base_path):
    """Collect all agents from src/agents/*.md."""
    agents = []
    agents_dir = base_path / "src" / "agents"

    if not agents_dir.exists():
        return agents

    for agent_file in agents_dir.glob("*.md"):
        if agent_file.name != "README.md":
            content = read_file_safe(agent_file)
            metadata = parse_yaml_frontmatter(content)
            agent_name = agent_file.stem
            if metadata.get('role') or metadata.get('description'):
                agents.append({
                    'name': agent_name,
                    'role': metadata.get('role', ''),
                    'description': metadata.get('description', ''),
                    'model': metadata.get('model', '')
                })

    return sorted(agents, key=lambda x: x['name'])


def filter_items(items, query):
    """Filter items by query string."""
    if not query:
        return items

    query_lower = query.lower()
    return [
        item for item in items
        if query_lower in item.get('name', '').lower() or
           query_lower in item.get('description', '').lower() or
           query_lower in item.get('role', '').lower()
    ]


def format_output(skills, commands, agents, query):
    """Format and print help output."""
    print("\n" + "=" * 60)
    print("iOS ClaudeKit Help System")
    print("=" * 60 + "\n")

    if query:
        print(f"Search Results for: '{query}'\n")

    # Skills section
    print("## Skills\n")
    if skills:
        for skill in skills:
            print(f"  {skill['name']}")
            if skill['description']:
                print(f"    {skill['description']}")
            print()
    else:
        print("  No skills found.\n")

    # Commands section
    print("## Commands\n")
    if commands:
        for cmd in commands:
            hint = f" {cmd['argument_hint']}" if cmd['argument_hint'] else ""
            print(f"  /{cmd['name']}{hint}")
            if cmd['description']:
                print(f"    {cmd['description']}")
            print()
    else:
        print("  No commands found.\n")

    # Agents section
    print("## Agents\n")
    if agents:
        for agent in agents:
            print(f"  {agent['name']}")
            if agent['role']:
                print(f"    Role: {agent['role']}")
            if agent['description']:
                print(f"    {agent['description']}")
            print()
    else:
        print("  No agents found.\n")

    # Quick start
    if not query:
        print("## Quick Start\n")
        print("  Basic Commands:")
        print("    /build     - Compile project")
        print("    /test      - Run tests")
        print("    /fix       - Fix issues")
        print("    /plan      - Create implementation plan")
        print("\n  Search Help:")
        print("    python3 ios-claudekit-help-system-interactive-parser.py <query>")
        print("    Example: python3 ios-claudekit-help-system-interactive-parser.py test\n")

    print("=" * 60 + "\n")


def main():
    """Main entry point."""
    # Get work context (assuming script runs from ios-claudekit root)
    work_context = Path(__file__).parent.parent.parent

    # Parse search query from arguments
    query = " ".join(sys.argv[1:]).strip() if len(sys.argv) > 1 else ""

    # Collect items
    skills = collect_skills(work_context)
    commands = collect_commands(work_context)
    agents = collect_agents(work_context)

    # Filter if query provided
    if query:
        skills = filter_items(skills, query)
        commands = filter_items(commands, query)
        agents = filter_items(agents, query)

    # Format and output
    format_output(skills, commands, agents, query)


if __name__ == "__main__":
    main()
