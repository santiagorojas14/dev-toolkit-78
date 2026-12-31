import winston from 'winston';
import 'winston-daily-rotate-file';
import path from 'path';

// logger setup for dev-toolkit-78 crypto operations
export const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.DailyRotateFile({
      filename: path.join(__dirname, '../logs/crypto-%DATE%.log'),
      datePattern: 'YYYY-MM-DD',
      zippedArchive: true,
      maxSize: '20m',
      maxFiles: '14d'
    })
  ]
});

// wrapper for common trade audit logging
export const logTrade = (type: string, amount: string, asset: string) => {
  logger.info('trade_execution', {
    action: type,
    amount,
    asset,
    timestamp: new Date().toISOString()
  });
};