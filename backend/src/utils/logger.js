const fs = require('fs');
const path = require('path');

class Logger {
  constructor() {
    this.logsDir = path.join(__dirname, '../../logs');
    
    if (!fs.existsSync(this.logsDir)) {
      fs.mkdirSync(this.logsDir, { recursive: true });
    }
  }

  formatMessage(level, message, data = null) {
    const timestamp = new Date().toISOString();
    let logMessage = `[${timestamp}] [${level}] ${message}`;
    
    if (data) {
      logMessage += ` ${JSON.stringify(data)}`;
    }
    
    return logMessage;
  }

  writeToFile(filename, message) {
    const filePath = path.join(this.logsDir, filename);
    
    fs.appendFile(filePath, message + '\n', (err) => {
      if (err) {
        console.error('Error writing to log file:', err);
      }
    });
  }

  info(message, data = null) {
    const logMessage = this.formatMessage('INFO', message, data);
    console.log(logMessage);
    this.writeToFile('app.log', logMessage);
  }

  error(message, error = null) {
    const logMessage = this.formatMessage('ERROR', message, error ? error.stack : null);
    console.error(logMessage);
    this.writeToFile('error.log', logMessage);
  }

  warn(message, data = null) {
    const logMessage = this.formatMessage('WARN', message, data);
    console.warn(logMessage);
    this.writeToFile('app.log', logMessage);
  }

  debug(message, data = null) {
    if (process.env.NODE_ENV === 'development') {
      const logMessage = this.formatMessage('DEBUG', message, data);
      console.debug(logMessage);
      this.writeToFile('debug.log', logMessage);
    }
  }

  http(req, res, duration) {
    const message = `${req.method} ${req.path} - ${res.statusCode} - ${duration}ms`;
    this.info(message, {
      ip: req.ip,
      userAgent: req.get('user-agent'),
    });
  }
}

module.exports = new Logger();