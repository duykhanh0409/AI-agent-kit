#!/usr/bin/env python3
"""
Interactive help system for tpp-mobile-agentic-kit.
Parses SKILL.md, command .md, and agent .md files from new directory structure.
Supports both iOS and Android platforms.
"""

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


def collect_skills(base_path, platform=None):
    """Collect skills from src/shared/skills and src/mobile/{ios,android}/skills."""
    skills = []

    # Shared skills
    shared_skills_dir = base_path / "src" / "shared" / "skills"
    if shared_skills_dir.exists():
        for skill_dir in shared_skills_dir.iterdir():
            if skill_dir.is_dir():
                skill_file = skill_dir / "SKILL.md"
                if skill_file.exists():
                    content = read_file_safe(skill_file)
                    metadata = parse_yaml_frontmatter(content)
                    if metadata.get('name') or metadata.get('description'):
                        skills.append({
                            'name': metadata.get('name', skill_dir.name),
                            'description': metadata.get('description', ''),
                            'version': metadata.get('version', '1.0.0'),
                            'platform': 'shared'
                        })

    # Platform-specific skills
    platforms = [platform] if platform else ['ios', 'android']
    for plat in platforms:
        skills_dir = base_path / "src" / "mobile" / plat / "skills"
        if not skills_dir.exists():
            continue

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
                            'version': metadata.get('version', '1.0.0'),
                            'platform': plat
                        })

    return sorted(skills, key=lambda x: (x['platform'], x['name']))


def collect_commands(base_path, platform=None):
    """Collect commands from src/shared/commands and src/mobile/{platform}/commands."""
    commands = []

    # Shared commands
    shared_dir = base_path / "src" / "shared" / "commands"
    if shared_dir.exists():
        for cmd_file in shared_dir.glob("*.md"):
            if cmd_file.name != "README.md":
                content = read_file_safe(cmd_file)
                metadata = parse_yaml_frontmatter(content)
                if metadata.get('description'):
                    commands.append({
                        'name': cmd_file.stem,
                        'description': metadata.get('description', ''),
                        'argument_hint': metadata.get('argument-hint', ''),
                        'platform': 'shared'
                    })

    # Platform-specific commands
    platforms = [platform] if platform else ['ios', 'android']
    for plat in platforms:
        commands_dir = base_path / "src" / "mobile" / plat / "commands"
        if not commands_dir.exists():
            continue

        for cmd_file in commands_dir.glob("*.md"):
            if cmd_file.name != "README.md":
                content = read_file_safe(cmd_file)
                metadata = parse_yaml_frontmatter(content)
                if metadata.get('description'):
                    commands.append({
                        'name': cmd_file.stem,
                        'description': metadata.get('description', ''),
                        'argument_hint': metadata.get('argument-hint', ''),
                        'platform': plat
                    })

    return sorted(commands, key=lambda x: (x['platform'], x['name']))


def collect_agents(base_path, platform=None):
    """Collect agents from src/shared/agents and src/mobile/{ios,android}/agents."""
    agents = []

    # Shared agents
    shared_agents_dir = base_path / "src" / "shared" / "agents"
    if shared_agents_dir.exists():
        for agent_file in shared_agents_dir.glob("*.md"):
            if agent_file.name != "README.md":
                content = read_file_safe(agent_file)
                metadata = parse_yaml_frontmatter(content)
                if metadata.get('role') or metadata.get('description') or metadata.get('name'):
                    agents.append({
                        'name': metadata.get('name', agent_file.stem),
                        'role': metadata.get('role', ''),
                        'description': metadata.get('description', ''),
                        'model': metadata.get('model', ''),
                        'platform': 'shared'
                    })

    # Platform-specific agents
    platforms = [platform] if platform else ['ios', 'android']
    for plat in platforms:
        agents_dir = base_path / "src" / "mobile" / plat / "agents"
        if not agents_dir.exists():
            continue

        for agent_file in agents_dir.glob("*.md"):
            if agent_file.name != "README.md":
                content = read_file_safe(agent_file)
                metadata = parse_yaml_frontmatter(content)
                if metadata.get('role') or metadata.get('description'):
                    agents.append({
                        'name': agent_file.stem,
                        'role': metadata.get('role', ''),
                        'description': metadata.get('description', ''),
                        'model': metadata.get('model', ''),
                        'platform': plat
                    })

    return sorted(agents, key=lambda x: (x['platform'], x['name']))


def filter_items(items, query):
    """Filter items by query string."""
    if not query:
        return items

    query_lower = query.lower()
    return [
        item for item in items
        if query_lower in item.get('name', '').lower() or
           query_lower in item.get('description', '').lower() or
           query_lower in item.get('role', '').lower() or
           query_lower in item.get('platform', '').lower()
    ]


def format_output(skills, commands, agents, query, platform):
    """Format and print help output."""
    title = "tpp-mobile-agentic-kit Help System"
    if platform:
        title += f" ({platform.upper()})"

    print("\n" + "=" * 60)
    print(title)
    print("=" * 60 + "\n")

    if query:
        print(f"Search Results for: '{query}'\n")

    # Skills section
    print("## Skills\n")
    if skills:
        current_platform = None
        for skill in skills:
            if skill['platform'] != current_platform:
                current_platform = skill['platform']
                print(f"  [{current_platform.upper()}]")
            print(f"    {skill['name']}")
            if skill['description']:
                desc = skill['description'][:80] + "..." if len(skill['description']) > 80 else skill['description']
                print(f"      {desc}")
        print()
    else:
        print("  No skills found.\n")

    # Commands section
    print("## Commands\n")
    if commands:
        current_platform = None
        for cmd in commands:
            if cmd['platform'] != current_platform:
                current_platform = cmd['platform']
                print(f"  [{current_platform.upper()}]")
            hint = f" {cmd['argument_hint']}" if cmd['argument_hint'] else ""
            print(f"    /{cmd['name']}{hint}")
            if cmd['description']:
                desc = cmd['description'][:80] + "..." if len(cmd['description']) > 80 else cmd['description']
                print(f"      {desc}")
        print()
    else:
        print("  No commands found.\n")

    # Agents section
    print("## Agents\n")
    if agents:
        current_platform = None
        for agent in agents:
            if agent['platform'] != current_platform:
                current_platform = agent['platform']
                print(f"  [{current_platform.upper()}]")
            print(f"    {agent['name']}")
            if agent['role']:
                print(f"      Role: {agent['role']}")
        print()
    else:
        print("  No agents found.\n")

    # Quick start
    if not query:
        print("## Quick Start\n")
        print("  Shared Commands:")
        print("    /cook      - Execute implementation plans")
        print("    /plan      - Create implementation plan")
        print("    /code      - Generate code")
        print("    /git-cm    - Commit with conventional messages")
        print()
        print("  iOS Commands:")
        print("    /build     - Build with xcodebuild")
        print("    /test      - Run XCTest/XCUITest")
        print("    /fix       - Fix iOS issues")
        print()
        print("  Android Commands:")
        print("    /build     - Build with Gradle")
        print("    /test      - Run JUnit/Espresso")
        print("    /fix       - Fix Android issues")
        print()
        print("  Search Help:")
        print("    python3 <script> <query>           # Search all")
        print("    python3 <script> --ios <query>     # iOS only")
        print("    python3 <script> --android <query> # Android only")
        print()

    print("=" * 60 + "\n")


def main():
    """Main entry point."""
    # Get work context (script is at src/shared/scripts/)
    work_context = Path(__file__).parent.parent.parent.parent

    # Parse arguments
    args = sys.argv[1:]
    platform = None
    query_parts = []

    for arg in args:
        if arg == '--ios':
            platform = 'ios'
        elif arg == '--android':
            platform = 'android'
        elif arg == '--help' or arg == '-h':
            print("Usage: python3 <script> [--ios|--android] [search query]")
            print("  --ios      Show iOS skills/commands/agents only")
            print("  --android  Show Android skills/commands/agents only")
            print("  <query>    Filter results by keyword")
            return
        else:
            query_parts.append(arg)

    query = " ".join(query_parts).strip()

    # Collect items
    skills = collect_skills(work_context, platform)
    commands = collect_commands(work_context, platform)
    agents = collect_agents(work_context, platform)

    # Filter if query provided
    if query:
        skills = filter_items(skills, query)
        commands = filter_items(commands, query)
        agents = filter_items(agents, query)

    # Format and output
    format_output(skills, commands, agents, query, platform)


if __name__ == "__main__":
    main()
