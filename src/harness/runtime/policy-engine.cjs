'use strict';

const DEFAULT_POLICIES = {
  read: 'allow',
  write: 'plan-bound',
  shell: 'approval-required',
  network: 'approval-required',
  deploy: 'approval-required',
  destructive: 'block',
};

function evaluateStep(step, options = {}) {
  const risk = step.risk || 'read';
  const decision = DEFAULT_POLICIES[risk] || 'approval-required';
  const dryRun = options.dryRun !== false;

  if (dryRun && decision !== 'block') {
    return {
      stepId: step.id,
      risk,
      decision: 'dry-run',
      reason: `Dry-run records ${risk} step without executing side effects.`,
    };
  }

  if (decision === 'block') {
    return {
      stepId: step.id,
      risk,
      decision: 'block',
      reason: 'Destructive actions are blocked by default policy.',
    };
  }

  return {
    stepId: step.id,
    risk,
    decision,
    reason: `Policy for ${risk} action is ${decision}.`,
  };
}

module.exports = { evaluateStep, DEFAULT_POLICIES };
