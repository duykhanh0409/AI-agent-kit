#!/usr/bin/env node
/**
 * usage-context-awareness.cjs
 * UserPromptSubmit hook: Warn when context usage exceeds 80%
 */

const { isHookEnabled } = require('./lib/ck-config-utils.cjs');
const { getPromptCount } = require('./lib/context-tracker.cjs');

async function main() {
  try {
    // Read input from stdin
    let inputData = '';
    for await (const chunk of process.stdin) {
      inputData += chunk;
    }

    const input = JSON.parse(inputData);

    // Check if hook is enabled
    if (!isHookEnabled('usage-context-awareness')) {
      console.log(JSON.stringify({}));
      return;
    }

    // Only process UserPromptSubmit events
    if (input.type !== 'UserPromptSubmit') {
      console.log(JSON.stringify({}));
      return;
    }

    // Estimate context usage based on prompt count
    // Rough estimate: each interaction cycle uses ~5-10% of context
    const promptCount = getPromptCount();
    const estimatedUsage = Math.min(promptCount * 7, 100);

    // Warn if over 80%
    if (estimatedUsage >= 80) {
      const warning = `## Context Usage Warning

Estimated context usage: ~${estimatedUsage}%

Consider:
- Summarizing key points before continuing
- Starting a new session for complex tasks
- Reducing verbose responses`;

      const output = {
        hookSpecificOutput: {
          additionalContext: warning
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
