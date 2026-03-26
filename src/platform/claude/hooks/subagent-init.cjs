#!/usr/bin/env node
/**
 * subagent-init.cjs
 * SubagentStart hook: Inject plan context and naming format
 */

const path = require('path');
const { loadConfig, isHookEnabled } = require('./lib/ck-config-utils.cjs');
const { buildNamingSection, buildContextSection } = require('./lib/context-builder.cjs');
const { getActivePlan } = require('./lib/context-tracker.cjs');

async function main() {
  try {
    // Read input from stdin
    let inputData = '';
    for await (const chunk of process.stdin) {
      inputData += chunk;
    }

    const input = JSON.parse(inputData);

    // Check if hook is enabled
    if (!isHookEnabled('subagent-init')) {
      console.log(JSON.stringify({}));
      return;
    }

    // Only process SubagentStart events
    if (input.type !== 'SubagentStart') {
      console.log(JSON.stringify({}));
      return;
    }

    const config = loadConfig();
    const cwd = process.cwd();
    const activePlan = getActivePlan();

    const plansDir = path.join(cwd, 'plans');
    const reportsDir = path.join(plansDir, 'reports');

    let contextParts = [];

    // Add subagent header
    contextParts.push('## Subagent Context');
    contextParts.push('');

    // Add context section
    contextParts.push(buildContextSection(activePlan, reportsDir, cwd));
    contextParts.push('');

    // Add naming section
    contextParts.push(buildNamingSection(config));
    contextParts.push('');

    // Add rules reminder
    contextParts.push('## Rules');
    contextParts.push(`- Reports → ${reportsDir}`);
    contextParts.push('- YAGNI / KISS / DRY');
    contextParts.push('- Concise, list unresolved Qs at end');

    const output = {
      hookSpecificOutput: {
        additionalContext: contextParts.join('\n')
      }
    };

    console.log(JSON.stringify(output));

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
