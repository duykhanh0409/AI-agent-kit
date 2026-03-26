#!/usr/bin/env node
/**
 * swift-lint-reminder.cjs
 * PostToolUse hook: Remind to run SwiftLint/ktlint after editing Swift/Kotlin files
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
    if (!isHookEnabled('swift-lint-reminder')) {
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

    // Check relevant tools
    const editTools = ['Edit', 'Write'];
    if (!editTools.includes(toolName)) {
      console.log(JSON.stringify({}));
      return;
    }

    const filePath = toolInput.file_path;
    if (!filePath) {
      console.log(JSON.stringify({}));
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    let reminder = null;

    if (ext === '.swift') {
      reminder = `## SwiftLint Reminder

Swift file modified: ${path.basename(filePath)}

Run SwiftLint to check code style:
\`\`\`bash
swiftlint lint --path "${filePath}"
\`\`\`

Or auto-fix issues:
\`\`\`bash
swiftlint --fix --path "${filePath}"
\`\`\``;
    } else if (ext === '.kt' || ext === '.kts') {
      reminder = `## Kotlin Lint Reminder

Kotlin file modified: ${path.basename(filePath)}

Run ktlint to check code style:
\`\`\`bash
./gradlew ktlintCheck
\`\`\`

Or run detekt for static analysis:
\`\`\`bash
./gradlew detekt
\`\`\``;
    }

    if (reminder) {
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
