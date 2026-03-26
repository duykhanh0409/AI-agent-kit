#!/usr/bin/env node
/**
 * descriptive-name.cjs
 * PreToolUse hook: Suggest kebab-case for new file names
 */

const path = require('path');
const fs = require('fs');
const { isHookEnabled } = require('./lib/ck-config-utils.cjs');

async function main() {
  try {
    // Read input from stdin
    let inputData = '';
    for await (const chunk of process.stdin) {
      inputData += chunk;
    }

    const input = JSON.parse(inputData);

    // Check if hook is enabled
    if (!isHookEnabled('descriptive-name')) {
      console.log(JSON.stringify({}));
      return;
    }

    // Only process PreToolUse events for Write
    if (input.type !== 'PreToolUse' || input.tool_name !== 'Write') {
      console.log(JSON.stringify({}));
      return;
    }

    const toolInput = input.tool_input || {};
    const filePath = toolInput.file_path;

    if (!filePath) {
      console.log(JSON.stringify({}));
      return;
    }

    // Check if file already exists (we only care about new files)
    if (fs.existsSync(filePath)) {
      console.log(JSON.stringify({}));
      return;
    }

    const fileName = path.basename(filePath);
    const nameWithoutExt = fileName.replace(path.extname(fileName), '');

    // Check if name uses kebab-case
    const isKebabCase = /^[a-z0-9]+(-[a-z0-9]+)*$/.test(nameWithoutExt);

    // Check if name is too short (less than 8 chars might not be descriptive)
    const isTooShort = nameWithoutExt.length < 8;

    if (!isKebabCase || isTooShort) {
      let suggestions = [];

      if (!isKebabCase) {
        suggestions.push('Use kebab-case: lowercase words separated by hyphens');
      }

      if (isTooShort) {
        suggestions.push('Use a longer, more descriptive name (8+ characters)');
      }

      const reminder = `## File Naming Suggestion

Creating new file: "${fileName}"

${suggestions.join('\n')}

Good examples:
- user-authentication-service.swift
- profile-view-controller.swift
- api-request-manager.swift`;

      const output = {
        hookSpecificOutput: {
          additionalContext: reminder
        }
      };

      console.log(JSON.stringify(output));
    } else {
      console.log(JSON.stringify({}));
    }

  } catch (err) {
    // Fail-open: output empty JSON on error
    console.log(JSON.stringify({}));
  }
}

// Handle stdin/stdout properly
if (require.main === module) {
  main().catch(() => {
    console.log(JSON.stringify({}));
    process.exit(0);
  });
}
