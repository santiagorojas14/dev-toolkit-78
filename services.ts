import * as fs from 'fs';
import * as path from 'path';

interface LoggerConfig {
  logDir: string;
  maxFileSize: number;
  maxFiles: number;
}

export class CryptoLogger {
  private logFilePath: string;
  private maxFileSize: number;
  private maxFiles: number;

  constructor(config: LoggerConfig) {
    if (!fs.existsSync(config.logDir)) {
      fs.mkdirSync(config.logDir, { recursive: true });
    }
    this.logFilePath = path.join(config.logDir, 'node.log');
    this.maxFileSize = config.maxFileSize;
    this.maxFiles = config.maxFiles;
  }

  public info(message: string, context?: Record<string, unknown>): this {
    this.write('INFO', message, context);
    return this;
  }

  public error(message: string, error?: Error, context?: Record<string, unknown>): this {
    this.write('ERROR', message, { ...context, stack: error?.stack });
    return this;
  }

  private write(level: string, message: string, context?: Record<string, unknown>): void {
    this.rotateLogIfNeeded();
    const timestamp = new Date().toISOString();
    const payload = JSON.stringify({ timestamp, level, message, context });
    fs.appendFileSync(this.logFilePath, payload + '\n', 'utf8');
  }

  private rotateLogIfNeeded(): void {
    if (!fs.existsSync(this.logFilePath)) return;
    const stats = fs.statSync(this.logFilePath);
    if (stats.size < this.maxFileSize) return;

    for (let i = this.maxFiles - 1; i >= 1; i--) {
      const current = path.join(path.dirname(this.logFilePath), `node.${i}.log`);
      const target = path.join(path.dirname(this.logFilePath), `node.${i + 1}.log`);
      if (fs.existsSync(current)) {
        if (i === this.maxFiles - 1) {
          fs.unlinkSync(current);
        } else {
          fs.renameSync(current, target);
        }
      }
    }
    fs.renameSync(this.logFilePath, path.join(path.dirname(this.logFilePath), 'node.1.log'));
  }
}
