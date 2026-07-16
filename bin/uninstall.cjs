#!/usr/bin/env node
'use strict';

/**
 * iOS Copilot Kit uninstaller.
 * Removes files installed by bin/install.cjs when the manifest is present.
 */

const fs = require('fs');
const path = require('path');

const MANIFEST_NAME = '.ios-copilot-kit.json';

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
    help: false,
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if ((arg === '--target' || arg === '-t') && args[i + 1]) {
      options.target = path.resolve(args[++i]);
    } else if (arg === '-h' || arg === '--help') {
      options.help = true;
    }
  }

  return options;
}

function printHelp() {
  console.log(`
iOS Copilot Kit Uninstaller

Usage:
  node bin/uninstall.cjs [--target /path/to/ios/repo]

Options:
  --target, -t   Repository to clean. Defaults to current directory.
  --help, -h     Show this help.
`);
}

function readManifest(targetRoot) {
  const manifestPath = path.join(targetRoot, MANIFEST_NAME);
  if (!fs.existsSync(manifestPath)) {
    fail(`No ${MANIFEST_NAME} manifest found in ${targetRoot}.`);
  }

  return JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
}

function main() {
  const options = parseArgs();
  if (options.help) {
    printHelp();
    return;
  }

  const targetRoot = options.target;
  const manifest = readManifest(targetRoot);

  for (const installedPath of manifest.installed || []) {
    const absolutePath = path.resolve(targetRoot, installedPath);
    if (absolutePath.startsWith(path.resolve(targetRoot))) {
      fs.rmSync(absolutePath, { recursive: true, force: true });
      log(`Removed ${path.relative(targetRoot, absolutePath)}`);
    }
  }

  fs.rmSync(path.join(targetRoot, MANIFEST_NAME), { force: true });
  log('Uninstall complete. Backup files with .ios-copilot-backup suffix are left untouched.');
}

main();
