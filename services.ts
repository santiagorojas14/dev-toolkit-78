import winston from 'winston';
import 'winston-daily-rotate-file';

/**
 * Crypto service logger configuration
 * handles rotation to prevent disk bloat
 */
const transport = new winston.transports.DailyRotateFile({
  filename: 'logs/crypto-%DATE%.log',
  datePattern: 'YYYY-MM-DD',
  zippedArchive: true,
  maxSize: '20m',
  maxFiles: '14d',
  level: 'info'
});

export const logger = winston.createLogger({
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    transport,
    new winston.transports.Console({
      format: winston.format.simple()
    })
  ]
});