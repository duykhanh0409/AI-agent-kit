#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const { readStdinJson, candidateText } = require('./hook-utils.cjs');

const event = readStdinJson();
const text = candidateText(event);

if (/\.swift\b/i.test(text)) {
  const message = 'Swift file changed. Run targeted iOS tests/build and SwiftLint if configured.';
  if (process.env.COPILOT_HARNESS_POST_EDIT_REMINDER === 'visible') {
    process.stdout.write(JSON.stringify({ systemMessage: message }));
  } else {
    const logDir = path.join(process.cwd(), '.agentic', 'copilot');
    fs.mkdirSync(logDir, { recursive: true });
    fs.appendFileSync(
      path.join(logDir, 'post-edit-reminders.jsonl'),
      JSON.stringify({ ts: new Date().toISOString(), message }) + '\n'
    );
    process.stdout.write(JSON.stringify({ continue: true }));
  }
} else {
  process.stdout.write(JSON.stringify({ continue: true }));
}
