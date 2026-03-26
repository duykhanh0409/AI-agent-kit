#!/usr/bin/env python3
"""
Resolve environment variables and date formats in JSON config
Usage: python3 resolve-env.py [config_file]
       Defaults to ~/.claude/.ck.json
"""

import os
import sys
import json
import re
from pathlib import Path
from datetime import datetime


def resolve_env_vars(text):
    """Resolve environment variables like $HOME, ${HOME}"""
    if not isinstance(text, str):
        return text

    # Resolve $HOME and ${HOME}
    text = text.replace('$HOME', os.path.expanduser('~'))
    text = re.sub(r'\$\{HOME\}', os.path.expanduser('~'), text)

    # Resolve other env vars
    def replace_env(match):
        var_name = match.group(1) or match.group(2)
        return os.environ.get(var_name, match.group(0))

    text = re.sub(r'\$\{([A-Za-z_][A-Za-z0-9_]*)\}', replace_env, text)
    text = re.sub(r'\$([A-Za-z_][A-Za-z0-9_]*)', replace_env, text)

    return text


def resolve_date_format(text):
    """Resolve date format placeholders like YYMMDD-HHmm"""
    if not isinstance(text, str):
        return text

    now = datetime.now()

    # Common date format patterns
    replacements = {
        'YYMMDD': now.strftime('%y%m%d'),
        'YYYYMMDD': now.strftime('%Y%m%d'),
        'HHmm': now.strftime('%H%M'),
        'YYYY': now.strftime('%Y'),
        'MM': now.strftime('%m'),
        'DD': now.strftime('%d'),
        'HH': now.strftime('%H'),
        'mm': now.strftime('%M'),
        'ss': now.strftime('%S'),
    }

    for pattern, replacement in replacements.items():
        text = text.replace(pattern, replacement)

    return text


def resolve_value(value):
    """Recursively resolve values in JSON structure"""
    if isinstance(value, str):
        # First resolve env vars, then dates
        value = resolve_env_vars(value)
        value = resolve_date_format(value)
        return value
    elif isinstance(value, dict):
        return {k: resolve_value(v) for k, v in value.items()}
    elif isinstance(value, list):
        return [resolve_value(item) for item in value]
    else:
        return value


def main():
    # Get config file from argument or use default
    if len(sys.argv) > 1:
        config_file = sys.argv[1]
    else:
        config_file = os.path.expanduser('~/.claude/.ck.json')

    # Read config file
    try:
        with open(config_file, 'r', encoding='utf-8') as f:
            config = json.load(f)
    except FileNotFoundError:
        print(f"Error: Config file not found: {config_file}", file=sys.stderr)
        sys.exit(1)
    except json.JSONDecodeError as e:
        print(f"Error: Invalid JSON in config file: {e}", file=sys.stderr)
        sys.exit(1)

    # Resolve all values
    resolved_config = resolve_value(config)

    # Output resolved JSON
    print(json.dumps(resolved_config, indent=2))


if __name__ == "__main__":
    main()
