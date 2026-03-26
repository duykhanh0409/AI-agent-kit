#!/usr/bin/env node
/**
 * post-edit-simplify-reminder.cjs
 * PostToolUse hook: Remind to simplify files exceeding 150 lines
 */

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
    if (!isHookEnabled('post-edit-simplify-reminder')) {
      console.log(JSON.stringify({}));
      return;
    }

    // Only process PostToolUse events
    if (input.type !== 'PostToolUse') {
      console.log(JSON.stringify({}));
      return;
    }

    const toolName = input.tool_name;
    const toolInput = input.tool_input || {};
    const toolOutput = input.tool_output || '';

    // Check relevant tools
    const editTools = ['Edit', 'Write'];
    if (!editTools.includes(toolName)) {
      console.log(JSON.stringify({}));
      return;
    }

    // Count lines in the content
    let lineCount = 0;
    let filePath = toolInput.file_path || 'file';

    if (toolName === 'Write' && toolInput.content) {
      lineCount = toolInput.content.split('\n').length;
    } else if (toolName === 'Edit' && toolInput.new_string) {
      // For Edit, we can't determine total file size easily
      // But we can warn if the new_string itself is large
      lineCount = toolInput.new_string.split('\n').length;
      if (lineCount < 50) {
        // Don't warn for small edits
        console.log(JSON.stringify({}));
        return;
      }
    }

    // Warn if file exceeds 150 lines
    if (lineCount > 150) {
      const reminder = `## File Size Notice

The file "${filePath}" exceeds 150 lines (${lineCount} lines). Consider:
- Breaking into smaller, focused modules
- Extracting reusable utilities
- Simplifying complex logic
- Following single responsibility principle`;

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
