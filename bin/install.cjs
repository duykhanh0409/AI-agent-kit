#!/usr/bin/env node
'use strict';

/**
 * iOS Copilot Kit installer.
 * Copies project-scoped GitHub Copilot customizations into an iOS repository.
 */

const fs = require('fs');
const path = require('path');

const KIT_ROOT = path.join(__dirname, '..');
const SOURCE_GITHUB = path.join(KIT_ROOT, '.github');
const MANIFEST_NAME = '.ios-copilot-kit.json';
const BACKUP_SUFFIX = '.ios-copilot-backup';

function log(message) {
  console.log(`[ios-copilot-kit] ${message}`);
}

function fail(message) {
  console.error(`[ios-copilot-kit] ERROR: ${message}`);
  process.exit(1);
}

function parseArgs() {
  const args = process.argv.slice(2);
  const options = {
    target: process.cwd(),
    yes: false,
    help: false,
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if ((arg === '--target' || arg === '-t') && args[i + 1]) {
      options.target = path.resolve(args[++i]);
    } else if (arg === '-y' || arg === '--yes') {
      options.yes = true;
    } else if (arg === '-h' || arg === '--help') {
      options.help = true;
    }
  }

  return options;
}

function printHelp() {
  console.log(`
iOS Copilot Kit Installer

Usage:
  node bin/install.cjs [--target /path/to/ios/repo] [-y]

Options:
  --target, -t   Repository to update. Defaults to current directory.
  --yes, -y      Run non-interactively.
  --help, -h     Show this help.

What gets installed:
  AGENTS.md
  .github/copilot-instructions.md
  .github/instructions/*.instructions.md
  .github/prompts/*.prompt.md
  .github/agents/*.agent.md
  .github/skills/*/SKILL.md
`);
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function backupIfExists(targetPath) {
  if (!fs.existsSync(targetPath)) return null;

  const backupPath = `${targetPath}${BACKUP_SUFFIX}`;
  fs.rmSync(backupPath, { recursive: true, force: true });
  fs.cpSync(targetPath, backupPath, { recursive: true });
  return backupPath;
}

function copyPath(sourcePath, targetPath, targetRoot, installed) {
  if (!fs.existsSync(sourcePath)) {
    fail(`Missing source path: ${sourcePath}`);
  }

  backupIfExists(targetPath);
  fs.rmSync(targetPath, { recursive: true, force: true });
  ensureDir(path.dirname(targetPath));
  fs.cpSync(sourcePath, targetPath, { recursive: true });
  installed.push(path.relative(targetRoot, targetPath));
}

function installDirectoryItems(sourceDir, targetDir, targetRoot, installed) {
  if (!fs.existsSync(sourceDir)) {
    fail(`Missing source directory: ${sourceDir}`);
  }

  ensureDir(targetDir);
  for (const entry of fs.readdirSync(sourceDir)) {
    if (entry.startsWith('.')) continue;
    copyPath(path.join(sourceDir, entry), path.join(targetDir, entry), targetRoot, installed);
  }
}

function writeManifest(targetRoot, installed) {
  const manifest = {
    name: 'ios-copilot-kit',
    installedAt: new Date().toISOString(),
    source: KIT_ROOT,
    installed,
  };

  fs.writeFileSync(
    path.join(targetRoot, MANIFEST_NAME),
    `${JSON.stringify(manifest, null, 2)}\n`,
    'utf8'
  );
}

function main() {
  const options = parseArgs();
  if (options.help) {
    printHelp();
    return;
  }

  if (!fs.existsSync(SOURCE_GITHUB)) {
    fail('Missing .github source customizations in this kit.');
  }

  const targetRoot = options.target;
  ensureDir(targetRoot);

  const targetGithub = path.join(targetRoot, '.github');
  const installed = [];

  log(`Installing GitHub Copilot iOS customizations to ${targetRoot}`);

  copyPath(
    path.join(KIT_ROOT, 'AGENTS.md'),
    path.join(targetRoot, 'AGENTS.md'),
    targetRoot,
    installed
  );

  copyPath(
    path.join(SOURCE_GITHUB, 'copilot-instructions.md'),
    path.join(targetGithub, 'copilot-instructions.md'),
    targetRoot,
    installed
  );

  for (const dir of ['instructions', 'prompts', 'agents', 'skills']) {
    installDirectoryItems(path.join(SOURCE_GITHUB, dir), path.join(targetGithub, dir), targetRoot, installed);
  }

  writeManifest(targetRoot, installed);

  log('Install complete.');
  log('Open the target repo in VS Code and use /brainstorm, /plan, /cook, /fix, or /review in Copilot Chat.');
}

main();
