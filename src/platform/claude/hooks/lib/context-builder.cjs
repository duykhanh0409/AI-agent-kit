#!/usr/bin/env node
/**
 * context-builder.cjs
 * Build markdown context sections for hooks
 */

const os = require('os');

/**
 * Build naming section with plan naming format
 * @param {Object} config - Configuration object
 * @returns {string} Markdown naming section
 */
function buildNamingSection(config) {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  const dateStr = `${yy}${mm}${dd}-${hh}${min}`;

  return `## Naming
- Report: plans/reports/{agent}-${dateStr}-{slug}.md
- Plan dir: plans/${dateStr}-{slug}/`;
}

/**
 * Build context section with paths
 * @param {string} planDir - Plan directory path
 * @param {string} reportsDir - Reports directory path
 * @param {string} cwd - Current working directory
 * @returns {string} Markdown context section
 */
function buildContextSection(planDir, reportsDir, cwd) {
  return `## Context
- Plan: ${planDir || 'none'}
- Reports: ${reportsDir}
- Paths: ${planDir} | ${cwd}/docs/`;
}

/**
 * Build environment section
 * @returns {string} Markdown environment section
 */
function buildEnvSection() {
  const now = new Date();
  const dateStr = now.toISOString().split('T')[0];

  return `## Environment
- CWD: ${process.cwd()}
- Platform: ${process.platform}
- User: ${os.userInfo().username}
- Date: ${dateStr}`;
}

module.exports = {
  buildNamingSection,
  buildContextSection,
  buildEnvSection
};
