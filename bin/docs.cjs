#!/usr/bin/env node
'use strict';

/**
 * Docs Site Launcher for tpp-mobile-agentic-kit
 * Auto-installs deps, starts Next.js dev server, opens browser.
 * Usage: node bin/docs.cjs [--port 3000]
 */

const { execSync, spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const SITE_DIR = path.join(__dirname, '..', 'site');
const DEFAULT_PORT = 3000;

// Parse --port flag
function getPort() {
  const idx = process.argv.indexOf('--port');
  if (idx !== -1 && process.argv[idx + 1]) {
    const p = parseInt(process.argv[idx + 1], 10);
    if (!isNaN(p) && p > 0 && p < 65536) return p;
  }
  return DEFAULT_PORT;
}

// Open URL in default browser (macOS/Linux)
function openBrowser(url) {
  const cmd = process.platform === 'darwin' ? 'open' : 'xdg-open';
  try {
    execSync(`${cmd} ${url}`, { stdio: 'ignore' });
  } catch {
    // Silently fail if no browser available
  }
}

function main() {
  const port = getPort();

  console.log('\n  \x1b[36m╔══════════════════════════════════════╗\x1b[0m');
  console.log('  \x1b[36m║\x1b[0m  TPP Mobile Agentic Kit \x1b[1mDocs\x1b[0m        \x1b[36m║\x1b[0m');
  console.log('  \x1b[36m╚══════════════════════════════════════╝\x1b[0m\n');

  // Check site/ exists
  if (!fs.existsSync(path.join(SITE_DIR, 'package.json'))) {
    console.error('  \x1b[31mError:\x1b[0m site/package.json not found.');
    console.error('  Make sure you are running from the project root.\n');
    process.exit(1);
  }

  // Auto-install if needed
  if (!fs.existsSync(path.join(SITE_DIR, 'node_modules'))) {
    console.log('  \x1b[33mInstalling dependencies...\x1b[0m\n');
    execSync('npm install', { cwd: SITE_DIR, stdio: 'inherit' });
    console.log('');
  }

  console.log(`  \x1b[32mStarting dev server on port ${port}...\x1b[0m`);
  console.log(`  \x1b[90mhttp://localhost:${port}\x1b[0m\n`);

  // Start Next.js dev server
  const child = spawn('npx', ['next', 'dev', '--port', String(port)], {
    cwd: SITE_DIR,
    stdio: 'inherit',
    shell: true,
  });

  // Open browser after short delay for server startup
  setTimeout(() => openBrowser(`http://localhost:${port}`), 3000);

  // Graceful shutdown
  const cleanup = () => {
    child.kill('SIGTERM');
    process.exit(0);
  };
  process.on('SIGINT', cleanup);
  process.on('SIGTERM', cleanup);

  child.on('exit', (code) => {
    process.exit(code ?? 0);
  });
}

main();
