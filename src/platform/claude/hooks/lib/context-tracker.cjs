#!/usr/bin/env node
/**
 * context-tracker.cjs
 * Track session context and state across hook invocations
 */

const fs = require('fs');
const path = require('path');

const SESSION_FILE = '/tmp/tpp-mobile-agentic-kit-session.json';

/**
 * Read session data from temp file
 * @returns {Object} Session data or empty object
 */
function readSession() {
  try {
    if (!fs.existsSync(SESSION_FILE)) {
      return { promptCount: 0, activePlan: null };
    }
    const content = fs.readFileSync(SESSION_FILE, 'utf8');
    return JSON.parse(content);
  } catch (err) {
    return { promptCount: 0, activePlan: null };
  }
}

/**
 * Write session data to temp file
 * @param {Object} data - Session data to write
 */
function writeSession(data) {
  try {
    fs.writeFileSync(SESSION_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    // Fail silently
  }
}

/**
 * Get active plan directory from session
 * @returns {string|null} Active plan directory or null
 */
function getActivePlan() {
  const session = readSession();
  return session.activePlan || null;
}

/**
 * Set active plan directory in session
 * @param {string} planDir - Plan directory path
 */
function setActivePlan(planDir) {
  const session = readSession();
  session.activePlan = planDir;
  writeSession(session);
}

/**
 * Increment prompt counter and return new count
 * @returns {number} New prompt count
 */
function incrementPromptCount() {
  const session = readSession();
  session.promptCount = (session.promptCount || 0) + 1;
  writeSession(session);
  return session.promptCount;
}

/**
 * Get current prompt count
 * @returns {number} Current prompt count
 */
function getPromptCount() {
  const session = readSession();
  return session.promptCount || 0;
}

module.exports = {
  readSession,
  writeSession,
  getActivePlan,
  setActivePlan,
  incrementPromptCount,
  getPromptCount,
  SESSION_FILE
};
