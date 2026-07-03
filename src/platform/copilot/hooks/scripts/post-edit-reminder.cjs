#!/usr/bin/env node
'use strict';

const { readStdinJson, candidateText } = require('./hook-utils.cjs');

const event = readStdinJson();
const text = candidateText(event);

if (/\.swift\b/i.test(text)) {
  process.stdout.write(JSON.stringify({
    systemMessage: 'Swift file changed. Run targeted iOS tests/build and SwiftLint if configured.',
  }));
} else {
  process.stdout.write(JSON.stringify({ continue: true }));
}
