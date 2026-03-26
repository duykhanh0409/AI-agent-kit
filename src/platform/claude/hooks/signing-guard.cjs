#!/usr/bin/env node
/**
 * signing-guard.cjs
 * PreToolUse hook: Block dangerous code signing and keychain operations
 */

const { isHookEnabled } = require('./lib/ck-config-utils.cjs');

const DANGEROUS_PATTERNS = [
  // iOS/macOS signing
  'security delete-keychain',
  'security delete-identity',
  'codesign --remove',
  'codesign -r',
  'rm -rf ~/Library/MobileDevice',
  'rm -rf ~/Library/Developer',
  'security delete-certificate',
  'xcrun altool --revoke',
  // Android signing
  'rm -f *.keystore',
  'rm -f *.jks',
  'rm -rf *.keystore',
  'rm -rf *.jks',
  'keytool -delete',
  'rm -f keystore.properties',
  'rm -rf keystore.properties'
];

async function main() {
  try {
    // Read input from stdin
    let inputData = '';
    for await (const chunk of process.stdin) {
      inputData += chunk;
    }

    const input = JSON.parse(inputData);

    // Check if hook is enabled
    if (!isHookEnabled('signing-guard')) {
      console.log(JSON.stringify({}));
      return;
    }

    // Only process PreToolUse events for Bash
    if (input.type !== 'PreToolUse' || input.tool_name !== 'Bash') {
      console.log(JSON.stringify({}));
      return;
    }

    const toolInput = input.tool_input || {};
    const command = toolInput.command || '';

    // Check for dangerous patterns
    for (const pattern of DANGEROUS_PATTERNS) {
      if (command.includes(pattern)) {
        const output = {
          hookSpecificOutput: {
            decision: 'block',
            reason: `DANGEROUS OPERATION BLOCKED: Command contains "${pattern}". This operation could delete signing certificates, keychains, or provisioning profiles. Such operations should be performed manually with extreme caution.`
          }
        };

        console.log(JSON.stringify(output));
        return;
      }
    }

    console.log(JSON.stringify({}));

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
