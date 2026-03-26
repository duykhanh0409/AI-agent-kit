#!/usr/bin/env node
/**
 * xcode-project-detector.cjs
 * SessionStart hook: Detect and report Xcode and Gradle project information
 */

const { findXcodeProject, findGradleProject, detectPlatform } = require('./lib/project-detector.cjs');
const { isHookEnabled } = require('./lib/ck-config-utils.cjs');

async function main() {
  try {
    let inputData = '';
    for await (const chunk of process.stdin) {
      inputData += chunk;
    }

    const input = JSON.parse(inputData);

    if (!isHookEnabled('xcode-project-detector')) {
      console.log(JSON.stringify({}));
      return;
    }

    if (input.type !== 'SessionStart') {
      console.log(JSON.stringify({}));
      return;
    }

    const cwd = process.cwd();
    const platform = detectPlatform(cwd);

    if (!platform) {
      console.log(JSON.stringify({}));
      return;
    }

    const sections = [];

    if (platform === 'ios' || platform === 'both') {
      const xcodeProject = findXcodeProject(cwd);
      if (xcodeProject) {
        sections.push(`## Xcode Project Information

Project detected in workspace:
- Type: ${xcodeProject.type.toUpperCase()}
- Name: ${xcodeProject.name}
- Path: ${xcodeProject.path}

Available for build configuration analysis and iOS-specific operations.`);
      }
    }

    if (platform === 'android' || platform === 'both') {
      const gradleProject = findGradleProject(cwd);
      if (gradleProject) {
        sections.push(`## Gradle Project Information

Android project detected:
- Type: ${gradleProject.type.toUpperCase()}
- Name: ${gradleProject.name}
- Path: ${gradleProject.path}

Available for build configuration analysis and Android-specific operations.`);
      }
    }

    if (sections.length > 0) {
      const output = {
        hookSpecificOutput: {
          additionalContext: sections.join('\n\n')
        }
      };
      console.log(JSON.stringify(output));
    } else {
      console.log(JSON.stringify({}));
    }

  } catch (err) {
    console.log(JSON.stringify({}));
  }
}

if (require.main === module) {
  main().catch(() => {
    console.log(JSON.stringify({}));
    process.exit(0);
  });
}
