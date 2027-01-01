import winston from 'winston';
import 'winston-daily-rotate-file';
import path from 'path';

/**
 * Crypto service logger setup with daily rotation
 * Retains logs for 14 days and restricts file size
 */
const transport = new winston.transports.DailyRotateFile({
  filename: path.join(__dirname, '../logs/crypto-%DATE%.log'),
  datePattern: 'YYYY-MM-DD',
  zippedArchive: true,
  maxSize: '20m',
  maxFiles: '14d'
});

export const logger = winston.createLogger({
  level: 'info',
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

// Usage example: logger.info('Order matched', { pair: 'BTC/USDT', price: 65000 });