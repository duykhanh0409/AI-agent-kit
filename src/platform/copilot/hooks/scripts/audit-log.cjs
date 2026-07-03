#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const { readStdinJson } = require('./hook-utils.cjs');

const event = readStdinJson();
const cwd = event.cwd || process.cwd();
const logDir = path.join(cwd, '.agentic', 'copilot');
const logPath = path.join(logDir, 'tool-audit.jsonl');

fs.mkdirSync(logDir, { recursive: true });
fs.appendFileSync(logPath, JSON.stringify({
  timestamp: event.timestamp || new Date().toISOString(),
  event: event.hook_event_name || event.hookEventName || 'PreToolUse',
  tool: event.tool_name || event.toolName || 'unknown',
  session: event.session_id || event.sessionId || null,
}) + '\n', 'utf8');

process.stdout.write(JSON.stringify({ continue: true }));
