#!/usr/bin/env node
/**
 * write-compact-marker.cjs
 * PostToolUse hook: Remind about kebab-case for markdown files
 */

const path = require('path');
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
    if (!isHookEnabled('write-compact-marker')) {
      console.log(JSON.stringify({}));
      return;
    }

    // Only process PostToolUse events for Write
    if (input.type !== 'PostToolUse' || input.tool_name !== 'Write') {
      console.log(JSON.stringify({}));
      return;
    }

    const toolInput = input.tool_input || {};
    const filePath = toolInput.file_path;

    if (!filePath) {
      console.log(JSON.stringify({}));
      return;
    }

    // Check if file is markdown
    const ext = path.extname(filePath).toLowerCase();
    if (ext === '.md' || ext === '.markdown') {
      const reminder = `IMPORTANT: MUST use kebab-case file naming with a long descriptive name to ensure this file name is self-documenting,
so that when LLM is using tools (Grep, Glob, Search) to list files, it can guess what the file does right away without reading the file.`;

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
