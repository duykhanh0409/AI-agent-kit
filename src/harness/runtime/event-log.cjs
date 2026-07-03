'use strict';

const fs = require('fs');

function appendEvent(filePath, event) {
  fs.appendFileSync(filePath, JSON.stringify({
    timestamp: new Date().toISOString(),
    ...event,
  }) + '\n', 'utf8');
}

module.exports = { appendEvent };
