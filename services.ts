import winston from 'winston';
import 'winston-daily-rotate-file';
import path from 'path';

/**
 * logger setup for dev-toolkit-78 crypto services
 * rotation configured for daily logs with 14 day retention
 */
export const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.DailyRotateFile({
      dirname: path.join(__dirname, '../logs'),
      filename: 'crypto-service-%DATE%.log',
      datePattern: 'YYYY-MM-DD',
      zippedArchive: true,
      maxSize: '20m',
      maxFiles: '14d'
    })
  ]
});

export const logMarketEvent = (pair: string, price: number) => {
  logger.info('market price update', { pair, price, timestamp: Date.now() });
};