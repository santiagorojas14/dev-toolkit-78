import * as fs from 'fs';
import * as path from 'path';

export interface LoggerConfig {
  logDir: string;
  maxFileSizeKb: number;
  maxFiles: number;
}

export function setupLogger(config: LoggerConfig): (level: string, message: string) => void {
  if (!fs.existsSync(config.logDir)) {
    fs.mkdirSync(config.logDir, { recursive: true });
  }

  const logFilePath = path.join(config.logDir, 'crypto-node.log');

  function rotateLogsIfNeeded(): void {
    if (!fs.existsSync(logFilePath)) return;
    const stats = fs.statSync(logFilePath);
    const fileSizeKb = stats.size / 1024;

    if (fileSizeKb > config.maxFileSizeKb) {
      for (let i = config.maxFiles - 1; i >= 1; i--) {
        const currentFile = path.join(config.logDir, `crypto-node.${i}.log`);
        const nextFile = path.join(config.logDir, `crypto-node.${i + 1}.log`);
        if (fs.existsSync(currentFile)) {
          if (i === config.maxFiles - 1) {
            fs.unlinkSync(currentFile);
          } else {
            fs.renameSync(currentFile, nextFile);
          }
        }
      }
      fs.renameSync(logFilePath, path.join(config.logDir, 'crypto-node.1.log'));
    }
  }

  return (level: string, message: string): void => {
    rotateLogsIfNeeded();
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] [${level.toUpperCase()}] ${message}\n`;
    fs.appendFileSync(logFilePath, logEntry, { encoding: 'utf8' });
  };
}