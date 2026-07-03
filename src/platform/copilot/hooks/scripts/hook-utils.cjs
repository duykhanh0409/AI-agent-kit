'use strict';

const fs = require('fs');

function readStdinJson() {
  const input = fs.readFileSync(0, 'utf8').trim();
  if (!input) return {};
  try {
    return JSON.parse(input);
  } catch {
    return {};
  }
}

function textFrom(value) {
  if (value == null) return '';
  if (typeof value === 'string') return value;
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

function toolInput(event) {
  return event.tool_input || event.toolInput || {};
}

function candidateText(event) {
  const input = toolInput(event);
  return [
    event.tool_name,
    event.toolName,
    input.command,
    input.file_path,
    input.filePath,
    input.path,
    input.uri,
    input.content,
  ].map(textFrom).join('\n');
}

function allow(extra = {}) {
  process.stdout.write(JSON.stringify({ continue: true, ...extra }));
}

function deny(reason) {
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: {
      permissionDecision: 'deny',
      permissionDecisionReason: reason,
    },
  }));
}

function ask(reason) {
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: {
      permissionDecision: 'ask',
      permissionDecisionReason: reason,
    },
  }));
}

module.exports = { readStdinJson, textFrom, toolInput, candidateText, allow, deny, ask };
