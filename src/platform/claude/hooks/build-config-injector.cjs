#!/usr/bin/env node
/**
 * build-config-injector.cjs
 * SubagentStart hook: Inject build configuration context (Xcode + Gradle)
 */

const path = require('path');
const { findXcodeProject, findGradleProject, detectPlatform } = require('./lib/project-detector.cjs');
const { isHookEnabled } = require('./lib/ck-config-utils.cjs');

function buildXcodeContext(xcodeProject) {
  const flag = xcodeProject.type === 'workspace' ? 'workspace' : 'project';
  return `## Xcode Build Configuration

Project: ${xcodeProject.name}
Type: ${xcodeProject.type}

Common build commands:
- Build: \`xcodebuild -${flag} "${xcodeProject.path}" -scheme <SCHEME> build\`
- Test: \`xcodebuild -${flag} "${xcodeProject.path}" -scheme <SCHEME> test\`
- Clean: \`xcodebuild -${flag} "${xcodeProject.path}" -scheme <SCHEME> clean\`

List schemes: \`xcodebuild -${flag} "${xcodeProject.path}" -list\``;
}

function buildGradleContext(gradleProject) {
  return `## Android Build Configuration (Gradle)

Project: ${gradleProject.name}
Type: ${gradleProject.type}

Common build commands:
- Debug build: \`./gradlew assembleDebug\`
- Release build: \`./gradlew assembleRelease\`
- Run tests: \`./gradlew test\`
- Clean build: \`./gradlew clean\`
- Install on device: \`./gradlew installDebug\``;
}

async function main() {
  try {
    let inputData = '';
    for await (const chunk of process.stdin) {
      inputData += chunk;
    }

    const input = JSON.parse(inputData);

    if (!isHookEnabled('build-config-injector')) {
      console.log(JSON.stringify({}));
      return;
    }

    if (input.type !== 'SubagentStart') {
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
      if (xcodeProject) sections.push(buildXcodeContext(xcodeProject));
    }

    if (platform === 'android' || platform === 'both') {
      const gradleProject = findGradleProject(cwd);
      if (gradleProject) sections.push(buildGradleContext(gradleProject));
    }

    if (sections.length > 0) {
      sections.unshift(`## Platform: ${platform}`);
    }

    const context = sections.join('\n\n');

    const output = context ? {
      hookSpecificOutput: {
        additionalContext: context
      }
    } : {};

    console.log(JSON.stringify(output));

  } catch (err) {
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
