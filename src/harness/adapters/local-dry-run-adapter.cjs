'use strict';

async function runStep(step) {
  return {
    adapter: 'local-dry-run',
    stepId: step.id,
    status: 'skipped',
    output: `Dry-run would ask ${step.agent} to ${step.action}.`,
  };
}

module.exports = { runStep };
