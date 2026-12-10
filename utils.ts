import winston from 'winston';
import 'winston-daily-rotate-file';

/**
 * Configuration for dev-toolkit-78 logging.
 * Rotates files daily, keeps 14 days of logs.
 */
export const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.DailyRotateFile({
      filename: 'logs/crypto-%DATE%.log',
      datePattern: 'YYYY-MM-DD',
      zippedArchive: true,
      maxSize: '20m',
      maxFiles: '14d'
    })
  ]
});

export interface LogMetadata {
  asset?: string;
  txHash?: string;
  status: 'success' | 'failure' | 'pending';
  [key: string]: unknown;
}

export const logTrade = (message: string, meta: LogMetadata): void => {
  logger.info(message, meta);
};