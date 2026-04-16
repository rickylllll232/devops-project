const fs = require('fs');
const path = require('path');

const logPath = path.join(__dirname, '../logs/app.log');

const log = (level, message) => {
  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] ${level.toUpperCase()}: ${message}\n`;

  fs.appendFileSync(logPath, logMessage);
};

module.exports = log;
