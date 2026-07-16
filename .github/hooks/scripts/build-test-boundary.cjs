#!/usr/bin/env node
'use strict';

const { readStdinJson, candidateText, ask, allow } = require('./hook-utils.cjs');

const event = readStdinJson();
const text = candidateText(event);

const isXcodeTest = /\bxcodebuild\s+test\b/i.test(text);
const isAllowedTestContext = /\b(ios-test|Tester|test\.prompt|xctest|xcuitest)\b/i.test(text);
const launchesApp = /\b(open|xcrun\s+simctl\s+launch|xcodebuild\s+test)\b/i.test(text);
const isDeveloperContext = /\b(Developer|code\.prompt|cook\.prompt|implementation)\b/i.test(text);

if (isXcodeTest && !isAllowedTestContext) {
  ask('xcodebuild test is outside implementation build-check mode. Use /ios-test or explicitly approve running tests.');
} else if (launchesApp && isDeveloperContext && !isAllowedTestContext) {
  ask('Launching the app or running simulator test workflows requires explicit approval. Implementation mode should use build-only validation.');
} else {
  allow();
}
