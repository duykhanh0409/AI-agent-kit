#!/usr/bin/env node
/**
 * project-detector.cjs
 * Detect Xcode and Gradle projects in directory tree (iOS + Android)
 */

const fs = require('fs');
const path = require('path');

const BLOCKED_DIRS = ['DerivedData', 'Pods', '.build', 'Carthage', '.swiftpm', 'node_modules', 'Build', '.gradle', '.idea', 'build'];

/**
 * Find Xcode project or workspace
 * Searches current dir and up to 3 parent levels
 * Priority: workspace > project
 * @param {string} dir - Starting directory
 * @returns {Object|null} { type: 'workspace'|'project', path: string, name: string } or null
 */
function findXcodeProject(dir) {
  let currentDir = path.resolve(dir);

  for (let level = 0; level < 4; level++) {
    try {
      const entries = fs.readdirSync(currentDir);

      // Check for blocked directories in path
      const pathSegments = currentDir.split(path.sep);
      if (pathSegments.some(seg => BLOCKED_DIRS.includes(seg))) {
        currentDir = path.dirname(currentDir);
        continue;
      }

      // First look for workspace (higher priority)
      for (const entry of entries) {
        if (entry.endsWith('.xcworkspace')) {
          const projectPath = path.join(currentDir, entry);
          return {
            type: 'workspace',
            path: projectPath,
            name: entry.replace('.xcworkspace', '')
          };
        }
      }

      // Then look for project
      for (const entry of entries) {
        if (entry.endsWith('.xcodeproj')) {
          const projectPath = path.join(currentDir, entry);
          return {
            type: 'project',
            path: projectPath,
            name: entry.replace('.xcodeproj', '')
          };
        }
      }

      // Move up one directory
      const parentDir = path.dirname(currentDir);
      if (parentDir === currentDir) break; // Reached root
      currentDir = parentDir;

    } catch (err) {
      // Permission denied or other error, try parent
      const parentDir = path.dirname(currentDir);
      if (parentDir === currentDir) break;
      currentDir = parentDir;
    }
  }

  return null;
}

/**
 * Find Gradle project (Android)
 * Searches current dir and up to 3 parent levels
 * @param {string} dir - Starting directory
 * @returns {Object|null} { type: 'gradle'|'gradle-kts', path: string, name: string } or null
 */
function findGradleProject(dir) {
  let currentDir = path.resolve(dir);

  for (let level = 0; level < 4; level++) {
    try {
      const entries = fs.readdirSync(currentDir);

      const pathSegments = currentDir.split(path.sep);
      if (pathSegments.some(seg => BLOCKED_DIRS.includes(seg))) {
        currentDir = path.dirname(currentDir);
        continue;
      }

      // Check for build.gradle.kts first (Kotlin DSL), then build.gradle (Groovy), then settings.gradle variants
      for (const gradleFile of ['build.gradle.kts', 'build.gradle', 'settings.gradle.kts', 'settings.gradle']) {
        if (entries.includes(gradleFile)) {
          const projectPath = path.join(currentDir, gradleFile);
          return {
            type: gradleFile.includes('.kts') ? 'gradle-kts' : 'gradle',
            path: projectPath,
            name: path.basename(currentDir)
          };
        }
      }

      const parentDir = path.dirname(currentDir);
      if (parentDir === currentDir) break;
      currentDir = parentDir;

    } catch (err) {
      const parentDir = path.dirname(currentDir);
      if (parentDir === currentDir) break;
      currentDir = parentDir;
    }
  }

  return null;
}

/**
 * Detect mobile platform from project files
 * @param {string} dir - Starting directory
 * @returns {'ios'|'android'|'both'|null}
 */
function detectPlatform(dir) {
  const xcode = findXcodeProject(dir);
  const gradle = findGradleProject(dir);

  if (xcode && gradle) return 'both';
  if (xcode) return 'ios';
  if (gradle) return 'android';
  return null;
}

module.exports = {
  findXcodeProject,
  findGradleProject,
  detectPlatform
};
