#!/usr/bin/env node
/**
 * Set active plan in session file
 * Usage: node set-active-plan.cjs /path/to/plan
 */

const fs = require('fs');
const path = require('path');

const SESSION_FILE = '/tmp/tpp-mobile-agentic-kit-session.json';

function main() {
  const planPath = process.argv[2];

  if (!planPath) {
    console.error('Error: Plan directory path required');
    console.error('Usage: node set-active-plan.cjs /path/to/plan');
    process.exit(1);
  }

  // Read or create session file
  let session = {};
  if (fs.existsSync(SESSION_FILE)) {
    try {
      const content = fs.readFileSync(SESSION_FILE, 'utf-8');
      session = JSON.parse(content);
    } catch (err) {
      console.error(`Warning: Failed to parse session file: ${err.message}`);
      session = {};
    }
  }

  // Update session
  const absolutePlanPath = path.resolve(planPath);
  session.activePlan = absolutePlanPath;
  session.reportsDir = path.join(absolutePlanPath, 'reports');
  session.lastUpdated = new Date().toISOString();

  // Write back
  try {
    fs.writeFileSync(SESSION_FILE, JSON.stringify(session, null, 2), 'utf-8');
    console.log(`✓ Active plan set to: ${absolutePlanPath}`);
    console.log(`✓ Reports directory: ${session.reportsDir}`);
  } catch (err) {
    console.error(`Error: Failed to write session file: ${err.message}`);
    process.exit(1);
  }
}

main();
