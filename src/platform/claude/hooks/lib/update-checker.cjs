#!/usr/bin/env node
/**
 * update-checker.cjs
 * Check for kit updates by comparing local version against latest git tag.
 * Parses CHANGELOG.md to show what's new.
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');

const MANIFEST_PATH = path.join(os.homedir(), '.tpp-mobile-agentic-kit.json');
const FETCH_TIMEOUT_MS = 5000;
const MAX_CHANGELOG_LINES = 8;

/**
 * Load installation manifest
 * @returns {Object|null} Manifest data or null
 */
function loadManifest() {
  try {
    if (!fs.existsSync(MANIFEST_PATH)) return null;
    return JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  } catch { return null; }
}

/**
 * Run git command in kit source directory
 * @param {string} cmd - Git command to run
 * @param {string} cwd - Working directory
 * @returns {string|null} stdout or null on failure
 */
function git(cmd, cwd) {
  try {
    return execSync(`git ${cmd}`, {
      cwd,
      timeout: FETCH_TIMEOUT_MS,
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'pipe'],
    }).trim();
  } catch { return null; }
}

/**
 * Compare two semver strings (e.g. "2.0.0" vs "2.1.0")
 * @returns {number} -1 if a < b, 0 if equal, 1 if a > b
 */
function compareSemver(a, b) {
  const pa = a.replace(/^v/, '').split('.').map(Number);
  const pb = b.replace(/^v/, '').split('.').map(Number);
  for (let i = 0; i < 3; i++) {
    if ((pa[i] || 0) < (pb[i] || 0)) return -1;
    if ((pa[i] || 0) > (pb[i] || 0)) return 1;
  }
  return 0;
}

/**
 * Extract changelog section for a specific version
 * @param {string} changelogPath - Path to CHANGELOG.md
 * @param {string} version - Version to extract (without v prefix)
 * @returns {string} Changelog summary or empty string
 */
function extractChangelog(changelogPath, version) {
  try {
    const content = fs.readFileSync(changelogPath, 'utf8');
    // Match section between ## [version] and next ## [
    const escaped = version.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(
      `## \\[${escaped}\\][^\\n]*\\n([\\s\\S]*?)(?=\\n## \\[|$)`
    );
    const match = content.match(regex);
    if (!match) return '';

    const lines = match[1].trim().split('\n')
      .filter(l => l.trim())
      .slice(0, MAX_CHANGELOG_LINES);

    return lines.join('\n');
  } catch { return ''; }
}

/**
 * Check for available updates
 * @returns {string|null} Update notification message or null if up-to-date
 */
function checkForUpdate() {
  const manifest = loadManifest();
  if (!manifest || !manifest.sourcePath || !manifest.version) return null;

  const src = manifest.sourcePath;
  if (!fs.existsSync(path.join(src, '.git'))) return null;

  // Fetch latest tags from origin (silent, fail-open)
  git('fetch origin --tags --quiet', src);

  // Get latest tag sorted by version
  const latestTag = git('tag --sort=-v:refname', src);
  if (!latestTag) return null;

  const latest = latestTag.split('\n')[0].trim();
  if (!latest) return null;

  const latestVersion = latest.replace(/^v/, '');
  const localVersion = manifest.version;

  if (compareSemver(localVersion, latestVersion) >= 0) return null;

  // Check how many commits behind
  const behindCount = git(
    `rev-list HEAD..${latest} --count`, src
  ) || '?';

  // Check if structural changes need --update (new files not yet symlinked)
  const needsUpdate = checkStructuralChanges(src, manifest);

  // Extract changelog for latest version
  const changelogPath = path.join(src, 'CHANGELOG.md');
  const changelog = extractChangelog(changelogPath, latestVersion);

  // Build notification
  const parts = [
    `## Kit Update Available: v${localVersion} → v${latestVersion} (${behindCount} commits behind)`,
    '',
  ];

  if (changelog) {
    parts.push("**What's new:**");
    parts.push(changelog);
    parts.push('');
  }

  parts.push('**To update:**');
  parts.push('```bash');
  parts.push(`cd ${src} && git pull`);
  if (needsUpdate) {
    parts.push(`node bin/install.cjs --update  # New files detected`);
  }
  parts.push('```');

  if (needsUpdate) {
    parts.push('');
    parts.push('> ⚠️ Structural changes detected — re-run installer to create new symlinks.');
  }

  return parts.join('\n');
}

/**
 * Check if new source files exist that aren't in current symlinks
 * Simple heuristic: compare current src/ entry count vs manifest symlink count
 * @param {string} srcPath - Kit source path
 * @param {Object} manifest - Installation manifest
 * @returns {boolean} True if --update is likely needed
 */
function checkStructuralChanges(srcPath, manifest) {
  try {
    const srcDir = path.join(srcPath, 'src');
    if (!fs.existsSync(srcDir)) return false;

    // Count linkable entries across shared + mobile dirs
    let srcCount = 0;
    const dirs = ['shared', 'mobile/ios', 'mobile/android'];
    for (const d of dirs) {
      const full = path.join(srcDir, d);
      if (!fs.existsSync(full)) continue;
      const subs = fs.readdirSync(full);
      for (const sub of subs) {
        const subPath = path.join(full, sub);
        if (!fs.statSync(subPath).isDirectory()) continue;
        srcCount += fs.readdirSync(subPath).length;
      }
    }

    // Compare with total symlinks in manifest
    const manifestTotal = Object.values(manifest.aiPlatforms || {})
      .reduce((sum, p) => sum + (p.symlinks || 0), 0);

    // If source has significantly more entries, structural update needed
    return srcCount > manifestTotal + 5;
  } catch { return false; }
}

module.exports = { checkForUpdate, loadManifest, compareSemver };
