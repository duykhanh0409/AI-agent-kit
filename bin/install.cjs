#!/usr/bin/env node
'use strict';

/**
 * Universal Multi-Platform Installer for tpp-mobile-agentic-kit
 * Supports: Claude Code, Codex CLI, Antigravity × iOS, Android
 */

const fs = require('fs');
const path = require('path');
const os = require('os');
const readline = require('readline');

// ============================================================================
// Configuration
// ============================================================================

const PKG_ROOT = path.join(__dirname, '..');
const PKG_SRC = path.join(PKG_ROOT, 'src');
const MANIFEST_PATH = path.join(os.homedir(), '.tpp-mobile-agentic-kit.json');
const BACKUP_SUFFIX = '.tpp-mobile-backup';

// Source directories
const SHARED_DIR = path.join(PKG_SRC, 'shared');
const MOBILE_IOS_DIR = path.join(PKG_SRC, 'mobile', 'ios');
const MOBILE_ANDROID_DIR = path.join(PKG_SRC, 'mobile', 'android');
const PLATFORM_CLAUDE_DIR = path.join(PKG_SRC, 'platform', 'claude');
const PLATFORM_CODEX_DIR = path.join(PKG_SRC, 'platform', 'codex');
const PLATFORM_AG_DIR = path.join(PKG_SRC, 'platform', 'antigravity');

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
    platformSrc: PLATFORM_CLAUDE_DIR,
    hasHooks: true,
  },
  codex: {
    name: 'Codex CLI',
    homeDir: path.join(os.homedir(), '.codex'),
    skillsDir: 'skills',
    rulesDir: 'rules',
    instructionFile: 'mobile-AGENTS.md',
    configFile: 'config.toml',
    platformSrc: PLATFORM_CODEX_DIR,
    hasHooks: false,
  },
  antigravity: {
    name: 'Antigravity',
    homeDir: path.join(os.homedir(), '.gemini'),
    skillsDir: path.join('antigravity', 'skills'),
    rulesDir: path.join('antigravity', 'rules'),
    workflowsDir: path.join('antigravity', 'workflows'),
    instructionFile: 'mobile-GEMINI.md',
    platformSrc: PLATFORM_AG_DIR,
    hasHooks: false,
  }
};

// ============================================================================
// Utilities
// ============================================================================

function log(msg) { console.log(`[tpp-mobile-kit] ${msg}`); }
function warn(msg) { console.warn(`[tpp-mobile-kit] WARN: ${msg}`); }
function fail(msg) { console.error(`[tpp-mobile-kit] ERROR: ${msg}`); process.exit(1); }
function success(msg) { console.log(`[tpp-mobile-kit] ✓ ${msg}`); }

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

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

function backupFile(filePath) {
  if (fs.existsSync(filePath)) {
    const stat = fs.lstatSync(filePath);
    const backupPath = filePath + BACKUP_SUFFIX;
    if (stat.isDirectory()) {
      // For directories, use recursive copy
      fs.cpSync(filePath, backupPath, { recursive: true });
    } else if (!stat.isSymbolicLink()) {
      fs.copyFileSync(filePath, backupPath);
    }
    log(`Backed up ${path.basename(filePath)}`);
  }
}

// ============================================================================
// CLI Argument Parsing
// ============================================================================

function parseArgs() {
  const args = process.argv.slice(2);
  const config = {
    mobilePlatform: 'both', // ios, android, both
    aiPlatforms: [],        // claude, codex, antigravity, or empty for auto-detect
    nonInteractive: false,
    update: false,          // update mode: skip prompts, use saved config
    help: false,
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--platform' && args[i + 1]) {
      config.mobilePlatform = args[++i];
    } else if (arg === '--ai-platform' && args[i + 1]) {
      config.aiPlatforms.push(args[++i]);
    } else if (arg === '--all') {
      config.nonInteractive = true;
    } else if (arg === '-y' || arg === '--yes') {
      config.nonInteractive = true;
    } else if (arg === '-h' || arg === '--help') {
      config.help = true;
    } else if (arg === '--update') {
      config.update = true;
      config.nonInteractive = true;
    }
  }

  return config;
}

function printHelp() {
  console.log(`
tpp-mobile-agentic-kit Installer

Usage: node install.cjs [options]

Options:
  --update                         Update from saved config (after git pull)
  --platform <ios|android|both>    Select mobile platform (default: both)
  --ai-platform <name>             Select AI platform (can be repeated)
                                   Options: claude, codex, antigravity
  --all, -y                        Install all detected platforms without prompts
  -h, --help                       Show this help message

Examples:
  node install.cjs                           # Interactive mode
  node install.cjs --update                  # Update after git pull
  node install.cjs --platform ios            # iOS only
  node install.cjs --ai-platform claude -y   # Claude Code only, no prompts
  node install.cjs --all                     # All detected platforms
`);
}

// ============================================================================
// Platform Detection
// ============================================================================

function detectAIPlatforms() {
  const detected = {};
  for (const [key, config] of Object.entries(AI_PLATFORMS)) {
    detected[key] = fs.existsSync(config.homeDir);
  }
  return detected;
}

// ============================================================================
// Interactive Prompts (simple stdin-based)
// ============================================================================

async function prompt(question) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim().toLowerCase());
    });
  });
}

async function selectAIPlatforms(detected) {
  console.log('\n  AI Platform Detection:');
  for (const [key, config] of Object.entries(AI_PLATFORMS)) {
    const status = detected[key] ? '✓ detected' : '✗ not found';
    console.log(`    [${detected[key] ? 'X' : ' '}] ${config.name.padEnd(15)} ${status}`);
  }

  const detectedKeys = Object.keys(detected).filter(k => detected[k]);
  if (detectedKeys.length === 0) {
    fail('No AI platforms detected. Please install Claude Code, Codex CLI, or Antigravity first.');
  }

  const answer = await prompt(`\n  Install to all detected platforms? [Y/n]: `);
  if (answer === '' || answer === 'y' || answer === 'yes') {
    return detectedKeys;
  }

  // Let user select individual platforms
  const selected = [];
  for (const key of detectedKeys) {
    const a = await prompt(`  Install to ${AI_PLATFORMS[key].name}? [Y/n]: `);
    if (a === '' || a === 'y' || a === 'yes') {
      selected.push(key);
    }
  }
  return selected;
}

async function selectMobilePlatforms() {
  console.log('\n  Mobile Platforms:');
  console.log('    [X] iOS        (17 skills, 7 agents, 3 rules, 15 commands)');
  console.log('    [X] Android    (10 skills, 6 agents, 3 rules, 15 commands)');

  const answer = await prompt(`\n  Install both iOS and Android? [Y/n]: `);
  if (answer === '' || answer === 'y' || answer === 'yes') {
    return 'both';
  }

  const ios = await prompt('  Install iOS content? [Y/n]: ');
  const android = await prompt('  Install Android content? [Y/n]: ');

  const installIos = ios === '' || ios === 'y' || ios === 'yes';
  const installAndroid = android === '' || android === 'y' || android === 'yes';

  if (installIos && installAndroid) return 'both';
  if (installIos) return 'ios';
  if (installAndroid) return 'android';
  fail('At least one mobile platform must be selected.');
}

// ============================================================================
// Symlink Creation
// ============================================================================

function createSymlinksFromDir(srcDir, targetDir, options = {}) {
  const { updateMode = false, logPrefix = '' } = options;
  if (!fs.existsSync(srcDir)) return { count: 0, items: [], backed: [] };

  ensureDir(targetDir);
  let count = 0;
  const items = [];
  const backed = [];

  const entries = fs.readdirSync(srcDir).filter(e => !e.startsWith('.'));
  for (const entry of entries) {
    const srcPath = path.join(srcDir, entry);
    const linkPath = path.join(targetDir, entry);

    if (fs.existsSync(linkPath)) {
      const stat = fs.lstatSync(linkPath);
      if (stat.isSymbolicLink()) {
        const target = fs.readlinkSync(linkPath);
        if (target === srcPath) continue; // Already linked correctly
        fs.unlinkSync(linkPath); // Remove stale symlink
      } else if (updateMode) {
        // Backup non-symlink files/dirs before overwriting in update mode
        backupFile(linkPath);
        backed.push(entry);
        if (stat.isDirectory()) {
          fs.rmSync(linkPath, { recursive: true });
        } else {
          fs.unlinkSync(linkPath);
        }
      } else {
        // Skip non-symlink files in normal mode
        continue;
      }
    }

    try {
      fs.symlinkSync(srcPath, linkPath);
      count++;
      items.push(entry);
    } catch (e) {
      warn(`Failed to symlink ${logPrefix}${entry}: ${e.message}`);
    }
  }

  return { count, items, backed };
}

function createFileSymlink(srcPath, linkPath, updateMode = false) {
  if (fs.existsSync(linkPath)) {
    const stat = fs.lstatSync(linkPath);
    if (stat.isSymbolicLink()) {
      if (fs.readlinkSync(linkPath) === srcPath) return false; // Already correct
      fs.unlinkSync(linkPath); // Stale symlink
    } else {
      backupFile(linkPath);
      fs.unlinkSync(linkPath);
    }
  }
  fs.symlinkSync(srcPath, linkPath);
  return true;
}

// ============================================================================
// Platform-Specific Installers
// ============================================================================

function installSharedContent(platformKey, updateMode = false) {
  const config = AI_PLATFORMS[platformKey];
  let total = 0;
  const opts = { updateMode };

  // Shared skills (all platforms)
  total += createSymlinksFromDir(
    path.join(SHARED_DIR, 'skills'),
    path.join(config.homeDir, config.skillsDir),
    opts
  ).count;

  // Shared rules (all platforms)
  if (config.rulesDir) {
    const sharedRulesDir = path.join(SHARED_DIR, 'rules');
    if (fs.existsSync(sharedRulesDir)) {
      total += createSymlinksFromDir(
        sharedRulesDir,
        path.join(config.homeDir, config.rulesDir),
        opts
      ).count;
    }
  }

  // Claude-specific shared content
  if (platformKey === 'claude') {
    total += createSymlinksFromDir(
      path.join(SHARED_DIR, 'agents'),
      path.join(config.homeDir, config.agentsDir),
      opts
    ).count;

    total += createSymlinksFromDir(
      path.join(SHARED_DIR, 'commands'),
      path.join(config.homeDir, 'commands'),
      opts
    ).count;

    total += createSymlinksFromDir(
      path.join(SHARED_DIR, 'scripts'),
      path.join(config.homeDir, 'scripts'),
      opts
    ).count;

    total += createSymlinksFromDir(
      path.join(SHARED_DIR, 'output-styles'),
      path.join(config.homeDir, 'output-styles'),
      opts
    ).count;
  }

  return total;
}

function installMobileContent(platformKey, mobilePlatform, updateMode = false) {
  const config = AI_PLATFORMS[platformKey];
  let total = 0;
  const stats = { ios: 0, android: 0 };
  const opts = { updateMode };

  const installIos = mobilePlatform === 'ios' || mobilePlatform === 'both';
  const installAndroid = mobilePlatform === 'android' || mobilePlatform === 'both';

  // iOS Content
  if (installIos) {
    // Skills (all platforms)
    stats.ios += createSymlinksFromDir(
      path.join(MOBILE_IOS_DIR, 'skills'),
      path.join(config.homeDir, config.skillsDir),
      opts
    ).count;

    // Claude-specific content
    if (platformKey === 'claude') {
      stats.ios += createSymlinksFromDir(
        path.join(MOBILE_IOS_DIR, 'agents'),
        path.join(config.homeDir, config.agentsDir),
        opts
      ).count;

      stats.ios += createSymlinksFromDir(
        path.join(MOBILE_IOS_DIR, 'commands'),
        path.join(config.homeDir, config.commandsDir),
        opts
      ).count;

      stats.ios += createSymlinksFromDir(
        path.join(MOBILE_IOS_DIR, 'rules'),
        path.join(config.homeDir, config.rulesDir),
        opts
      ).count;

      stats.ios += createSymlinksFromDir(
        path.join(MOBILE_IOS_DIR, 'workflows'),
        path.join(config.homeDir, config.workflowsDir),
        opts
      ).count;
    }
  }

  // Android Content
  if (installAndroid) {
    // Skills (all platforms)
    stats.android += createSymlinksFromDir(
      path.join(MOBILE_ANDROID_DIR, 'skills'),
      path.join(config.homeDir, config.skillsDir),
      opts
    ).count;

    // Claude-specific content
    if (platformKey === 'claude') {
      stats.android += createSymlinksFromDir(
        path.join(MOBILE_ANDROID_DIR, 'agents'),
        path.join(config.homeDir, config.agentsDir),
        opts
      ).count;

      stats.android += createSymlinksFromDir(
        path.join(MOBILE_ANDROID_DIR, 'commands'),
        path.join(config.homeDir, config.commandsDir),
        opts
      ).count;

      stats.android += createSymlinksFromDir(
        path.join(MOBILE_ANDROID_DIR, 'rules'),
        path.join(config.homeDir, config.rulesDir),
        opts
      ).count;

      stats.android += createSymlinksFromDir(
        path.join(MOBILE_ANDROID_DIR, 'workflows'),
        path.join(config.homeDir, config.workflowsDir),
        opts
      ).count;
    }
  }

  total = stats.ios + stats.android;
  return { total, stats };
}

function installPlatformFiles(platformKey, updateMode = false) {
  const config = AI_PLATFORMS[platformKey];
  let installed = 0;
  const opts = { updateMode };

  // Instruction file (CLAUDE.md, AGENTS.md, GEMINI.md)
  const instructionSrc = path.join(config.platformSrc, config.instructionFile.replace('mobile-', ''));
  const instructionDest = path.join(config.homeDir, config.instructionFile);

  if (fs.existsSync(instructionSrc)) {
    if (fs.existsSync(instructionDest)) {
      const stat = fs.lstatSync(instructionDest);
      if (stat.isSymbolicLink()) {
        fs.unlinkSync(instructionDest);
      } else if (updateMode) {
        backupFile(instructionDest);
        fs.unlinkSync(instructionDest);
      }
    }
    try {
      fs.symlinkSync(instructionSrc, instructionDest);
      installed++;
    } catch (e) {
      warn(`Failed to link ${config.instructionFile}: ${e.message}`);
    }
  }

  // Claude hooks
  if (platformKey === 'claude' && config.hasHooks) {
    const hooksResult = createSymlinksFromDir(
      path.join(config.platformSrc, 'hooks'),
      path.join(config.homeDir, 'hooks'),
      opts
    );
    installed += hooksResult.count;
  }

  // Antigravity workflows
  if (platformKey === 'antigravity') {
    const agWorkflowsSrc = path.join(config.platformSrc, 'workflows');
    const agWorkflowsDest = path.join(config.homeDir, config.workflowsDir);
    ensureDir(agWorkflowsDest);
    const wfResult = createSymlinksFromDir(agWorkflowsSrc, agWorkflowsDest, opts);
    installed += wfResult.count;
  }

  return installed;
}

function installStatusline(updateMode = false) {
  const statuslineSrc = path.join(PLATFORM_CLAUDE_DIR, 'statusline');
  const claudeHome = AI_PLATFORMS.claude.homeDir;
  let installed = 0;

  // Main statusline script → ~/.claude/statusline.cjs
  const mainSrc = path.join(statuslineSrc, 'statusline.cjs');
  const mainDest = path.join(claudeHome, 'statusline.cjs');
  if (fs.existsSync(mainSrc) && createFileSymlink(mainSrc, mainDest, updateMode)) {
    installed++;
  }

  // Statusline lib dependencies → ~/.claude/hooks/lib/
  const hooksLibDir = path.join(claudeHome, 'hooks', 'lib');
  ensureDir(hooksLibDir);
  const libs = ['colors.cjs', 'transcript-parser.cjs', 'config-counter.cjs'];
  for (const lib of libs) {
    const libSrc = path.join(statuslineSrc, 'lib', lib);
    const libDest = path.join(hooksLibDir, lib);
    if (fs.existsSync(libSrc) && createFileSymlink(libSrc, libDest, updateMode)) {
      installed++;
    }
  }

  if (installed > 0) success(`Statusline: ${installed} files linked`);
  return installed;
}

// ============================================================================
// Claude Settings Merge
// ============================================================================

function mergeClaudeSettings() {
  const config = AI_PLATFORMS.claude;
  const settingsPath = path.join(config.homeDir, config.settingsFile);
  const templatePath = path.join(config.platformSrc, '.ck.json.template');
  const hooksTemplatePath = path.join(config.platformSrc, 'settings-hooks.json');

  backupFile(settingsPath);
  const settings = readJSON(settingsPath) || {};

  // Merge kits from .ck.json.template
  const template = readJSON(templatePath);
  if (template && template.kits) {
    settings.kits = settings.kits || {};
    for (const [kitName, kitConfig] of Object.entries(template.kits)) {
      settings.kits[kitName] = kitConfig;
    }
  }

  // Merge hooks from settings-hooks.json into settings.hooks (Claude native format)
  const hooksTemplate = readJSON(hooksTemplatePath);
  if (hooksTemplate) {
    settings.hooks = settings.hooks || {};
    for (const [eventType, entries] of Object.entries(hooksTemplate)) {
      settings.hooks[eventType] = settings.hooks[eventType] || [];
      for (const newEntry of entries) {
        const matcherKey = newEntry.matcher || '';
        // Find existing entry with same matcher
        const existing = settings.hooks[eventType].find(e => (e.matcher || '') === matcherKey);
        if (existing) {
          // Add only missing hook commands (dedup by command string)
          existing.hooks = existing.hooks || [];
          for (const hook of newEntry.hooks) {
            const cmdExists = existing.hooks.some(h => h.command === hook.command);
            if (!cmdExists) {
              existing.hooks.push(hook);
            }
          }
        } else {
          // Add new entry for this matcher
          settings.hooks[eventType].push(newEntry);
        }
      }
    }
    success('Hooks registered in settings.json');
  } else {
    warn('No settings-hooks.json found, skipping hook registration');
  }

  // Set statusline if not already configured (camelCase key, object format required by Claude Code)
  if (!settings.statusLine || typeof settings.statusLine === 'string') {
    // Remove legacy wrong-cased key if present
    if (settings.statusline) delete settings.statusline;
    settings.statusLine = {
      type: 'command',
      command: 'node $HOME/.claude/statusline.cjs',
    };
    success('Statusline configured');
  }

  writeJSON(settingsPath, settings);
  log('Claude settings merged');
}

// ============================================================================
// Manifest Management
// ============================================================================

function writeManifest(aiPlatforms, mobilePlatform, stats) {
  const manifest = {
    version: '2.1.0',
    installedAt: new Date().toISOString(),
    mobilePlatform,
    aiPlatforms: {},
    sourcePath: PKG_ROOT,
  };

  for (const platform of aiPlatforms) {
    manifest.aiPlatforms[platform] = {
      installed: true,
      symlinks: stats[platform] || 0,
    };
  }

  writeJSON(MANIFEST_PATH, manifest);
  log(`Manifest written to ${MANIFEST_PATH}`);
}

function loadManifest() {
  const manifest = readJSON(MANIFEST_PATH);
  if (!manifest) {
    fail('No previous installation found. Run installer without --update first.');
  }
  return manifest;
}

// ============================================================================
// Main
// ============================================================================

async function main() {
  const args = parseArgs();

  if (args.help) {
    printHelp();
    process.exit(0);
  }

  // Update mode: load saved configuration
  let savedManifest = null;
  if (args.update) {
    savedManifest = loadManifest();
    log('Update mode: Using saved configuration');
    log(`  Mobile platform: ${savedManifest.mobilePlatform}`);
    log(`  AI platforms: ${Object.keys(savedManifest.aiPlatforms).join(', ')}`);
    args.aiPlatforms = Object.keys(savedManifest.aiPlatforms);
    args.mobilePlatform = savedManifest.mobilePlatform;
  }

  console.log('\n╔═══════════════════════════════════════════════════════════╗');
  if (args.update) {
    console.log('║              tpp-mobile-agentic-kit Update                ║');
  } else {
    console.log('║          tpp-mobile-agentic-kit Installer                 ║');
  }
  console.log('║   Universal Mobile Dev Kit for AI Coding Assistants      ║');
  console.log('╚═══════════════════════════════════════════════════════════╝\n');

  // Detect AI platforms
  const detected = detectAIPlatforms();

  // Determine which AI platforms to install to
  let selectedAI;
  if (args.aiPlatforms.length > 0) {
    selectedAI = args.aiPlatforms.filter(p => detected[p]);
    if (selectedAI.length === 0) {
      fail('Specified AI platforms not detected on this system.');
    }
  } else if (args.nonInteractive) {
    selectedAI = Object.keys(detected).filter(k => detected[k]);
  } else {
    selectedAI = await selectAIPlatforms(detected);
  }

  // Determine mobile platform
  let mobilePlatform;
  if (args.mobilePlatform && ['ios', 'android', 'both'].includes(args.mobilePlatform)) {
    mobilePlatform = args.mobilePlatform;
  } else if (args.nonInteractive) {
    mobilePlatform = 'both';
  } else {
    mobilePlatform = await selectMobilePlatforms();
  }

  // Install
  console.log('\n  Installing...\n');
  const stats = {};

  for (const platform of selectedAI) {
    const config = AI_PLATFORMS[platform];
    log(`Installing to ${config.name}...`);
    ensureDir(config.homeDir);

    let platformTotal = 0;

    // Shared content (Claude only)
    platformTotal += installSharedContent(platform, args.update);

    // Mobile content
    const mobileResult = installMobileContent(platform, mobilePlatform, args.update);
    platformTotal += mobileResult.total;

    // Platform-specific files
    platformTotal += installPlatformFiles(platform, args.update);

    // Claude-specific: statusline + settings
    if (platform === 'claude') {
      platformTotal += installStatusline(args.update);
      mergeClaudeSettings();
    }

    stats[platform] = platformTotal;
    success(`${config.name}: ${platformTotal} symlinks created`);
  }

  // Write manifest
  writeManifest(selectedAI, mobilePlatform, stats);

  // Summary
  console.log('\n╔═══════════════════════════════════════════════════════════╗');
  if (args.update) {
    console.log('║                      Update Complete                      ║');
  } else {
    console.log('║                    Installation Complete                  ║');
  }
  console.log('╚═══════════════════════════════════════════════════════════╝\n');

  console.log('  Summary:');
  console.log(`    Mobile platforms: ${mobilePlatform}`);
  console.log(`    AI platforms: ${selectedAI.map(p => AI_PLATFORMS[p].name).join(', ')}`);
  console.log(`    Total symlinks: ${Object.values(stats).reduce((a, b) => a + b, 0)}`);

  console.log('\n  Next steps:');
  for (const platform of selectedAI) {
    if (platform === 'claude') {
      console.log('    Claude Code: Restart to load new hooks. Try /build, /test, /arch');
    } else if (platform === 'codex') {
      console.log('    Codex CLI: Use $skill-name to invoke skills');
    } else if (platform === 'antigravity') {
      console.log('    Antigravity: Use /build, /test, /deploy workflows');
    }
  }
  console.log('');
}

main().catch(e => {
  fail(`Installation failed: ${e.message}`);
});
