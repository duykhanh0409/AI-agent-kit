'use strict';

const fs = require('fs');
const path = require('path');

function writeSummary(runDir, state) {
  const lines = [
    `# Harness Run: ${state.workflow}`,
    '',
    `**Mode:** ${state.mode}`,
    `**Status:** ${state.status}`,
    `**Input:** ${state.input || 'None'}`,
    '',
    '## Steps',
    '',
    '| Step | Agent | Action | Risk | Decision |',
    '|------|-------|--------|------|----------|',
  ];

  for (const step of state.steps) {
    lines.push(`| ${step.id} | ${step.agent} | ${step.action} | ${step.risk} | ${step.policy.decision} |`);
  }

  lines.push('', '## Notes', '', 'This run was produced by the local harness runtime. Dry-run mode records orchestration without executing platform adapter side effects.');

  fs.writeFileSync(path.join(runDir, 'reports', 'summary.md'), lines.join('\n') + '\n', 'utf8');
}

module.exports = { writeSummary };
