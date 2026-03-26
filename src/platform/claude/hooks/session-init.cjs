#!/usr/bin/env node
/**
 * session-init.cjs
 * SessionStart hook: Detect Xcode project and inject environment context
 */

const { findXcodeProject } = require('./lib/project-detector.cjs');
const { buildEnvSection } = require('./lib/context-builder.cjs');
const { isHookEnabled } = require('./lib/ck-config-utils.cjs');
const { checkForUpdate } = require('./lib/update-checker.cjs');

async function main() {
  try {
    // Read input from stdin
    let inputData = '';
    for await (const chunk of process.stdin) {
      inputData += chunk;
    }

    const input = JSON.parse(inputData);

    // Check if hook is enabled
    if (!isHookEnabled('session-init')) {
      console.log(JSON.stringify({}));
      return;
    }

    // Only process SessionStart events
    if (input.type !== 'SessionStart') {
      console.log(JSON.stringify({}));
      return;
    }

    const cwd = process.cwd();
    const xcodeProject = findXcodeProject(cwd);

    let contextParts = [];

    // Add session info
    contextParts.push('## Session Started');
    contextParts.push(`iOS ClaudeKit session initialized in: ${cwd}`);
    contextParts.push('');

    // Add Xcode project info if detected
    if (xcodeProject) {
      contextParts.push('## Xcode Project Detected');
      contextParts.push(`- Type: ${xcodeProject.type}`);
      contextParts.push(`- Name: ${xcodeProject.name}`);
      contextParts.push(`- Path: ${xcodeProject.path}`);
      contextParts.push('');
    }

    // Add environment section
    contextParts.push(buildEnvSection());

    // Check for kit updates
    const updateNotice = checkForUpdate();
    if (updateNotice) {
      contextParts.push('');
      contextParts.push(updateNotice);
    }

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
