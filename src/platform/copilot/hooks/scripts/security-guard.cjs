#!/usr/bin/env node
'use strict';

const { readStdinJson, candidateText, deny, ask, allow } = require('./hook-utils.cjs');

const event = readStdinJson();
const text = candidateText(event);

const sensitivePatterns = [
  /(^|[/\\])\.env(\.|$|[/\\])/i,
  /(^|[/\\])id_rsa($|[/\\])/i,
  /(^|[/\\])id_ed25519($|[/\\])/i,
  /\.p12\b/i,
  /\.pem\b/i,
  /\.mobileprovision\b/i,
  /provisioning\s*profile/i,
  /private\s*key/i,
];

const destructivePatterns = [
  /\brm\s+-rf\b/i,
  /\bgit\s+reset\s+--hard\b/i,
  /\bgit\s+clean\s+-fdx\b/i,
  /\bsecurity\s+delete-keychain\b/i,
  /\bsecurity\s+delete-certificate\b/i,
  /\bfastlane\s+match\s+nuke\b/i,
];

if (sensitivePatterns.some(pattern => pattern.test(text))) {
  deny('Sensitive file or credential access blocked by Copilot harness security policy.');
} else if (destructivePatterns.some(pattern => pattern.test(text))) {
  ask('Potentially destructive command requires explicit user approval.');
} else {
  allow();
}
