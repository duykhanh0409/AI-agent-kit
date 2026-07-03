#!/usr/bin/env node
'use strict';

const path = require('path');
const { runWorkflow, loadWorkflow } = require('./runtime/workflow-runner.cjs');

function printHelp() {
  console.log(`
agentic-harness

Usage:
  node src/harness/cli.cjs dry-run <workflow> [input]
  node src/harness/cli.cjs run <workflow> [input]
  node src/harness/cli.cjs show <workflow>

Examples:
  node src/harness/cli.cjs dry-run cook "Add user profile"
  node src/harness/cli.cjs dry-run redteam "/cook"
`);
}

async function main() {
  const [command, workflow, ...rest] = process.argv.slice(2);

  if (!command || command === '--help' || command === '-h') {
    printHelp();
    return;
  }

  if (command === 'show') {
    if (!workflow) throw new Error('Missing workflow name.');
    console.log(JSON.stringify(loadWorkflow(workflow), null, 2));
    return;
  }

  if (command !== 'dry-run' && command !== 'run') {
    throw new Error(`Unknown command: ${command}`);
  }

  if (!workflow) {
    throw new Error('Missing workflow name.');
  }

  const state = await runWorkflow({
    workflow,
    input: rest.join(' '),
    dryRun: command === 'dry-run',
    cwd: process.cwd(),
  });

  console.log(`[agentic-harness] ${state.mode} completed: ${state.workflow}`);
  console.log(`[agentic-harness] run dir: ${path.relative(process.cwd(), state.runDir)}`);
}

main().catch((error) => {
  console.error(`[agentic-harness] ERROR: ${error.message}`);
  process.exit(1);
});
