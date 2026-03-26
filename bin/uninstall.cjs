#!/usr/bin/env node
'use strict';

/**
 * Universal Multi-Platform Uninstaller for tpp-mobile-agentic-kit
 * Removes symlinks and config entries based on manifest or scanning
 */

const fs = require('fs');
const path = require('path');
const os = require('os');

// ============================================================================
// Configuration
// ============================================================================

const MANIFEST_PATH = path.join(os.homedir(), '.tpp-mobile-agentic-kit.json');
const BACKUP_SUFFIX = '.tpp-mobile-backup';

// AI Platform configurations
const AI_PLATFORMS = {
  claude: {
    name: 'Claude Code',
    homeDir: path.join(os.homedir(), '.claude'),
    skillsDir: 'skills',
    commandsDir: 'commands',
    agentsDir: 'agents',
    rulesDir: 'rules',
    workflowsDir: 'workflows',
    scriptsDir: 'scripts',
    outputStylesDir: 'output-styles',
    hooksDir: 'hooks',
    instructionFile: 'mobile-CLAUDE.md',
    settingsFile: 'settings.json',
  },
  codex: {
    name: 'Codex CLI',
    homeDir: path.join(os.homedir(), '.codex'),
    skillsDir: 'skills',
    instructionFile: 'mobile-AGENTS.md',
  },
  antigravity: {
    name: 'Antigravity',
    homeDir: path.join(os.homedir(), '.gemini'),
    skillsDir: path.join('antigravity', 'skills'),
    workflowsDir: path.join('antigravity', 'workflows'),
    instructionFile: 'mobile-GEMINI.md',
  }
};

// Content markers for identifying our symlinks
const KIT_MARKERS = ['tpp-mobile-agentic-kit', 'ios-claudekit'];

// ============================================================================
// Utilities
// ============================================================================

function log(msg) { console.log(`[tpp-mobile-kit] ${msg}`); }
function warn(msg) { console.warn(`[tpp-mobile-kit] WARN: ${msg}`); }
function fail(msg) { console.error(`[tpp-mobile-kit] ERROR: ${msg}`); process.exit(1); }
function success(msg) { console.log(`[tpp-mobile-kit] ✓ ${msg}`); }

function readJSON(filePath) {
  if (!fs.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (e) {
    warn(`Failed to parse ${filePath}: ${e.message}`);
    return null;
  }
}

function writeJSON(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

// ============================================================================
// CLI Argument Parsing
// ============================================================================

function parseArgs() {
  const args = process.argv.slice(2);
  const config = {
    mobilePlatform: 'both', // ios, android, both
    aiPlatforms: [],        // claude, codex, antigravity, or empty for all installed
    help: false,
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--platform' && args[i + 1]) {
      config.mobilePlatform = args[++i];
    } else if (arg === '--ai-platform' && args[i + 1]) {
      config.aiPlatforms.push(args[++i]);
    } else if (arg === '-h' || arg === '--help') {
      config.help = true;
    }
  }

  return config;
}

function printHelp() {
  console.log(`
tpp-mobile-agentic-kit Uninstaller

Usage: node uninstall.cjs [options]

Options:
  --platform <ios|android|both>    Remove specific mobile platform content
  --ai-platform <name>             Remove from specific AI platform
                                   Options: claude, codex, antigravity
  -h, --help                       Show this help message

Examples:
  node uninstall.cjs                           # Remove all
  node uninstall.cjs --platform ios            # Remove iOS content only
  node uninstall.cjs --ai-platform codex       # Remove Codex artifacts only
`);
}

// ============================================================================
// Symlink Removal
// ============================================================================

function isKitSymlink(linkPath) {
  if (!fs.existsSync(linkPath)) return false;
  try {
    const stat = fs.lstatSync(linkPath);
    if (!stat.isSymbolicLink()) return false;
    const target = fs.readlinkSync(linkPath);
    return KIT_MARKERS.some(marker => target.includes(marker));
  } catch {
    return false;
  }
}

function removeKitSymlinksFromDir(dirPath) {
  if (!fs.existsSync(dirPath)) return 0;

  let removed = 0;
  const entries = fs.readdirSync(dirPath);

  for (const entry of entries) {
    const linkPath = path.join(dirPath, entry);
    if (isKitSymlink(linkPath)) {
      try {
        fs.unlinkSync(linkPath);
        removed++;
      } catch (e) {
        warn(`Failed to remove ${entry}: ${e.message}`);
      }
    }
  }

  return removed;
}

function removeInstructionFile(platformKey) {
  const config = AI_PLATFORMS[platformKey];
  const filePath = path.join(config.homeDir, config.instructionFile);

  if (isKitSymlink(filePath)) {
    try {
      fs.unlinkSync(filePath);
      return 1;
    } catch (e) {
      warn(`Failed to remove ${config.instructionFile}: ${e.message}`);
    }
  }
  return 0;
}

// ============================================================================
// Platform-Specific Uninstall
// ============================================================================

function uninstallFromClaude(mobilePlatform) {
  const config = AI_PLATFORMS.claude;
  let total = 0;

  // Remove skills
  total += removeKitSymlinksFromDir(path.join(config.homeDir, config.skillsDir));

  // Remove Claude-specific content
  total += removeKitSymlinksFromDir(path.join(config.homeDir, config.commandsDir));
  total += removeKitSymlinksFromDir(path.join(config.homeDir, config.agentsDir));
  total += removeKitSymlinksFromDir(path.join(config.homeDir, config.rulesDir));
  total += removeKitSymlinksFromDir(path.join(config.homeDir, config.workflowsDir));
  total += removeKitSymlinksFromDir(path.join(config.homeDir, config.scriptsDir));
  total += removeKitSymlinksFromDir(path.join(config.homeDir, config.outputStylesDir));
  total += removeKitSymlinksFromDir(path.join(config.homeDir, config.hooksDir));

  // Remove statusline symlinks
  const statuslinePath = path.join(config.homeDir, 'statusline.cjs');
  if (isKitSymlink(statuslinePath)) {
    fs.unlinkSync(statuslinePath);
    total++;
  }
  // Remove statusline lib deps from hooks/lib/
  total += removeKitSymlinksFromDir(path.join(config.homeDir, 'hooks', 'lib'));

  // Remove instruction file
  total += removeInstructionFile('claude');

  // Also check for legacy ios-CLAUDE.md
  const legacyPath = path.join(config.homeDir, 'ios-CLAUDE.md');
  if (isKitSymlink(legacyPath)) {
    fs.unlinkSync(legacyPath);
    total++;
  }

  return total;
}

function uninstallFromCodex(mobilePlatform) {
  const config = AI_PLATFORMS.codex;
  let total = 0;

  // Remove skills
  total += removeKitSymlinksFromDir(path.join(config.homeDir, config.skillsDir));

  // Remove instruction file
  total += removeInstructionFile('codex');

  return total;
}

function uninstallFromAntigravity(mobilePlatform) {
  const config = AI_PLATFORMS.antigravity;
  let total = 0;

  // Remove skills
  total += removeKitSymlinksFromDir(path.join(config.homeDir, config.skillsDir));

  // Remove workflows
  total += removeKitSymlinksFromDir(path.join(config.homeDir, config.workflowsDir));

  // Remove instruction file
  total += removeInstructionFile('antigravity');

  return total;
}

// ============================================================================
// Config Cleanup
// ============================================================================

function cleanClaudeSettings() {
  const settingsPath = path.join(AI_PLATFORMS.claude.homeDir, 'settings.json');
  const settings = readJSON(settingsPath);
  if (!settings) return;

  let modified = false;

  // Remove kit entries
  if (settings.kits) {
    const kitsToRemove = ['iOS ClaudeKit', 'tpp-mobile-agentic-kit', 'Mobile Agentic Kit'];
    for (const kit of kitsToRemove) {
      if (settings.kits[kit]) {
        delete settings.kits[kit];
        modified = true;
      }
    }
    if (Object.keys(settings.kits).length === 0) {
      delete settings.kits;
    }
  }

  // Remove statusline config (both legacy and current key)
  if (settings.statusline) { delete settings.statusline; modified = true; }
  if (settings.statusLine) { delete settings.statusLine; modified = true; }

  // Remove hooks referencing our packages
  for (const hookType of ['hooks', 'userPromptSubmitHooks', 'preToolUseHooks', 'postToolUseHooks']) {
    if (Array.isArray(settings[hookType])) {
      const original = settings[hookType].length;
      settings[hookType] = settings[hookType].filter(h => {
        const str = JSON.stringify(h);
        return !KIT_MARKERS.some(marker => str.includes(marker));
      });
      if (settings[hookType].length !== original) modified = true;
      if (settings[hookType].length === 0) delete settings[hookType];
    }
  }

  if (modified) {
    writeJSON(settingsPath, settings);
    log('Claude settings cleaned');
  }
}

// ============================================================================
// Manifest Management
// ============================================================================

function updateManifest(removedPlatforms, remainingPlatforms) {
  if (remainingPlatforms.length === 0) {
    // Remove manifest entirely
    if (fs.existsSync(MANIFEST_PATH)) {
      fs.unlinkSync(MANIFEST_PATH);
      log('Manifest removed');
    }
  } else {
    // Update manifest with remaining platforms
    const manifest = readJSON(MANIFEST_PATH) || { version: '2.1.0', aiPlatforms: {} };
    for (const platform of removedPlatforms) {
      delete manifest.aiPlatforms[platform];
    }
    manifest.updatedAt = new Date().toISOString();
    writeJSON(MANIFEST_PATH, manifest);
    log('Manifest updated');
  }
}

// ============================================================================
// Main
// ============================================================================

function main() {
  const args = parseArgs();

  if (args.help) {
    printHelp();
    process.exit(0);
  }

  console.log('\n╔═══════════════════════════════════════════════════════════╗');
  console.log('║         tpp-mobile-agentic-kit Uninstaller                ║');
  console.log('╚═══════════════════════════════════════════════════════════╝\n');

  // Read manifest to determine what's installed
  const manifest = readJSON(MANIFEST_PATH);

  // Determine which platforms to uninstall from
  let platformsToUninstall;
  if (args.aiPlatforms.length > 0) {
    platformsToUninstall = args.aiPlatforms;
  } else if (manifest && manifest.aiPlatforms) {
    platformsToUninstall = Object.keys(manifest.aiPlatforms);
  } else {
    // Fallback: check all platforms
    platformsToUninstall = Object.keys(AI_PLATFORMS).filter(
      p => fs.existsSync(AI_PLATFORMS[p].homeDir)
    );
  }

  if (platformsToUninstall.length === 0) {
    log('No platforms found to uninstall from.');
    process.exit(0);
  }

  console.log(`  Uninstalling from: ${platformsToUninstall.map(p => AI_PLATFORMS[p].name).join(', ')}`);
  console.log(`  Mobile platform filter: ${args.mobilePlatform}\n`);

  const stats = {};
  const removedPlatforms = [];
  const remainingPlatforms = [];

  for (const platform of platformsToUninstall) {
    if (!AI_PLATFORMS[platform]) continue;

    log(`Removing from ${AI_PLATFORMS[platform].name}...`);

    let removed = 0;
    switch (platform) {
      case 'claude':
        removed = uninstallFromClaude(args.mobilePlatform);
        cleanClaudeSettings();
        break;
      case 'codex':
        removed = uninstallFromCodex(args.mobilePlatform);
        break;
      case 'antigravity':
        removed = uninstallFromAntigravity(args.mobilePlatform);
        break;
    }

    stats[platform] = removed;
    if (removed > 0) {
      removedPlatforms.push(platform);
      success(`${AI_PLATFORMS[platform].name}: ${removed} items removed`);
    } else {
      remainingPlatforms.push(platform);
      log(`${AI_PLATFORMS[platform].name}: nothing to remove`);
    }
  }

  // Update manifest
  updateManifest(removedPlatforms, remainingPlatforms);

  // Summary
  const totalRemoved = Object.values(stats).reduce((a, b) => a + b, 0);

  console.log('\n╔═══════════════════════════════════════════════════════════╗');
  console.log('║                    Uninstall Complete                     ║');
  console.log('╚═══════════════════════════════════════════════════════════╝\n');

  console.log('  Summary:');
  console.log(`    Total items removed: ${totalRemoved}`);
  console.log(`    Platforms cleaned: ${removedPlatforms.map(p => AI_PLATFORMS[p].name).join(', ') || 'none'}`);

  // Check for backup
  const claudeBackup = path.join(AI_PLATFORMS.claude.homeDir, 'settings.json' + BACKUP_SUFFIX);
  if (fs.existsSync(claudeBackup)) {
    console.log(`\n  Note: Settings backup available at ${path.basename(claudeBackup)}`);
  }

  console.log('\n  Your user data was preserved.\n');
}

main();
