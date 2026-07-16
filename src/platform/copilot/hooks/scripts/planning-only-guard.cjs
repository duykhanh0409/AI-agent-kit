#!/usr/bin/env node
'use strict';

const { readStdinJson, textFrom, toolInput, deny, allow } = require('./hook-utils.cjs');

const event = readStdinJson();
const input = toolInput(event);
const eventText = textFrom(event);
const toolName = textFrom(event.tool_name || event.toolName);

const planningContextPatterns = [
  /\bbrainstorm\b/i,
  /\bBrainstormer\b/i,
  /\bplan\b/i,
  /\bPlanner\b/i,
];

const writeToolPatterns = [
  /\bedit\b/i,
  /\bwrite\b/i,
  /\bcreate\b/i,
  /\bapply\b/i,
  /\bnotebookEdit\b/i,
];

const allowedPlanningPaths = [
  /^plans\//,
  /^docs\/knowledge\//,
  /^docs\/.*\.md$/,
];

function normalizePath(value) {
  return textFrom(value)
    .replace(/^file:\/\//, '')
    .replace(process.cwd() + '/', '')
    .replace(/\\/g, '/');
}

function targetPath() {
  return normalizePath(
    input.file_path ||
    input.filePath ||
    input.path ||
    input.uri ||
    input.target ||
    input.destination ||
    ''
  );
}

function isPlanningContext() {
  return planningContextPatterns.some(pattern => pattern.test(eventText));
}

function isWriteTool() {
  const text = [toolName, textFrom(input.command), textFrom(input)].join('\n');
  return writeToolPatterns.some(pattern => pattern.test(text));
}

function isAllowedPath(filePath) {
  if (!filePath) return false;
  return allowedPlanningPaths.some(pattern => pattern.test(filePath));
}

if (!isPlanningContext() || !isWriteTool()) {
  allow();
} else {
  const filePath = targetPath();
  if (isAllowedPath(filePath)) {
    allow();
  } else {
    deny('Planning-only command blocked a source-code edit. Use /cook or /code after the brainstorm/plan is approved.');
  }
}
