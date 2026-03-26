#!/usr/bin/env node
/**
 * ck-config-utils.cjs
 * Utilities for loading and checking .ck.json configuration
 */

const fs = require('fs');
const path = require('path');
const os = require('os');

const CONFIG_PATH = path.join(os.homedir(), '.claude', '.ck.json');

/**
 * Load configuration from ~/.claude/.ck.json
 * @returns {Object} Parsed config or empty object if not found
 */
function loadConfig() {
  try {
    if (!fs.existsSync(CONFIG_PATH)) {
      return {};
    }
    const content = fs.readFileSync(CONFIG_PATH, 'utf8');
    return JSON.parse(content);
  } catch (err) {
    return {};
  }
}

/**
 * Check if a hook is enabled in configuration
 * @param {string} hookName - Name of the hook to check
 * @returns {boolean} True if enabled (default) or not explicitly disabled
 */
function isHookEnabled(hookName) {
  const config = loadConfig();
  if (!config.hooks) return true;
  return config.hooks[hookName] !== false;
}

module.exports = {
  loadConfig,
  isHookEnabled,
  CONFIG_PATH
};
