'use strict';

const fs = require('fs');
const path = require('path');

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function createRunDir(cwd, workflowName, slug) {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').slice(0, 13);
  const safeSlug = (slug || 'run').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'run';
  const runDir = path.join(cwd, '.agentic', 'runs', `${stamp}-${workflowName}-${safeSlug}`);
  ensureDir(path.join(runDir, 'reports'));
  return runDir;
}

function writeState(runDir, state) {
  fs.writeFileSync(path.join(runDir, 'run.json'), JSON.stringify(state, null, 2) + '\n', 'utf8');
}

module.exports = { createRunDir, writeState, ensureDir };
