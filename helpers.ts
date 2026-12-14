import * as fs from 'fs';
import * as path from 'path';

export interface LoggerConfig {
  logDir: string;
  maxFileSizeMb: number;
  maxFiles: number;
}

export class CryptoLogger {
  private logFilePath: string;
  private config: LoggerConfig;

  constructor(config: LoggerConfig) {
    this.config = config;
    if (!fs.existsSync(this.config.logDir)) {
      fs.mkdirSync(this.config.logDir, { recursive: true });
    }
    this.logFilePath = path.join(this.config.logDir, 'node_operations.log');
  }

  private checkRotation(): void {
    if (!fs.existsSync(this.logFilePath)) return;
    const stats = fs.statSync(this.logFilePath);
    const fileSizeMb = stats.size / (1024 * 1024);

    if (fileSizeMb >= this.config.maxFileSizeMb) {
      for (let i = this.config.maxFiles - 1; i >= 1; i--) {
        const currentFile = `${this.logFilePath}.${i}`;
        const nextFile = `${this.logFilePath}.${i + 1}`;
        if (fs.existsSync(currentFile)) {
          if (i === this.config.maxFiles - 1) {
            fs.unlinkSync(currentFile);
          } else {
            fs.renameSync(currentFile, nextFile);
          }
        }
      }
      fs.renameSync(this.logFilePath, `${this.logFilePath}.1`);
    }
  }

  public log(level: 'INFO' | 'WARN' | 'ERROR', txHash: string, message: string): void {
    this.checkRotation();
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] [${level}] [Tx: ${txHash}] ${message}\n`;
    fs.appendFileSync(this.logFilePath, logEntry, { encoding: 'utf8' });
  }
}