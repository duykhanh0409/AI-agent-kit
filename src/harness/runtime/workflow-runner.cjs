'use strict';

const fs = require('fs');
const path = require('path');
const { evaluateStep } = require('./policy-engine.cjs');
const { appendEvent } = require('./event-log.cjs');
const { createRunDir, writeState } = require('./state-store.cjs');
const { writeSummary } = require('./report-writer.cjs');
const dryRunAdapter = require('../adapters/local-dry-run-adapter.cjs');

function loadWorkflow(name) {
  const filePath = path.join(__dirname, '..', 'workflows', `${name}.workflow.json`);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Unknown workflow: ${name}`);
  }
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

async function runWorkflow(options) {
  const workflow = loadWorkflow(options.workflow);
  const cwd = options.cwd || process.cwd();
  const runDir = createRunDir(cwd, workflow.name, options.input || workflow.name);
  const eventsPath = path.join(runDir, 'events.jsonl');
  const policyPath = path.join(runDir, 'policy-decisions.jsonl');
  const state = {
    workflow: workflow.name,
    description: workflow.description,
    mode: options.dryRun === false ? 'run' : 'dry-run',
    status: 'running',
    input: options.input || '',
    runDir,
    steps: [],
    startedAt: new Date().toISOString(),
  };

  appendEvent(eventsPath, { type: 'run_started', workflow: workflow.name, input: state.input });

  for (const step of workflow.steps) {
    const policy = evaluateStep(step, { dryRun: options.dryRun !== false });
    appendEvent(policyPath, { type: 'policy_decision', ...policy });
    appendEvent(eventsPath, { type: 'step_started', stepId: step.id, agent: step.agent, action: step.action });

    const result = await dryRunAdapter.runStep(step);
    const stepState = { ...step, policy, result };
    state.steps.push(stepState);

    appendEvent(eventsPath, { type: 'step_finished', stepId: step.id, status: result.status });
  }

  state.status = 'completed';
  state.finishedAt = new Date().toISOString();
  writeState(runDir, state);
  writeSummary(runDir, state);
  appendEvent(eventsPath, { type: 'run_finished', status: state.status });

  return state;
}

module.exports = { runWorkflow, loadWorkflow };
