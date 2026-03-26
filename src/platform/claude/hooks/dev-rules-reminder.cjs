#!/usr/bin/env node
/**
 * dev-rules-reminder.cjs
 * UserPromptSubmit hook: Inject development rules reminder every 5th prompt
 */

const { isHookEnabled } = require('./lib/ck-config-utils.cjs');
const { incrementPromptCount } = require('./lib/context-tracker.cjs');

async function main() {
  try {
    // Read input from stdin
    let inputData = '';
    for await (const chunk of process.stdin) {
      inputData += chunk;
    }

    const input = JSON.parse(inputData);

    // Check if hook is enabled
    if (!isHookEnabled('dev-rules-reminder')) {
      console.log(JSON.stringify({}));
      return;
    }

    // Only process UserPromptSubmit events
    if (input.type !== 'UserPromptSubmit') {
      console.log(JSON.stringify({}));
      return;
    }

    // Increment prompt count
    const promptCount = incrementPromptCount();

    // Inject reminder every 5th prompt
    if (promptCount % 5 === 0) {
      const reminder = `## Development Rules Reminder

Follow YAGNI/KISS/DRY principles. Check docs/ for code standards and architecture guidelines.`;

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
