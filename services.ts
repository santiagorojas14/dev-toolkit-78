import * as fs from 'fs';
import * as path from 'path';

export interface LoggerConfig {
    logDir: string;
    maxFileSizeMb: number;
    retentionDays: number;
}

export class CryptoLogger {
    private logFilePath: string;
    private maxBytes: number;

    constructor(private config: LoggerConfig) {
        if (!fs.existsSync(config.logDir)) {
            fs.mkdirSync(config.logDir, { recursive: true });
        }
        this.logFilePath = path.join(config.logDir, 'node_operations.log');
        this.maxBytes = config.maxFileSizeMb * 1024 * 1024;
    }

    public info(txHash: string, message: string): void {
        this.writeLog('INFO', txHash, message);
    }

    public error(txHash: string, message: string): void {
        this.writeLog('ERROR', txHash, message);
    }

    private rotateLogIfNeeded(): void {
        if (!fs.existsSync(this.logFilePath)) return;
        
        const stats = fs.statSync(this.logFilePath);
        if (stats.size >= this.maxBytes) {
            const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
            const archivePath = path.join(this.config.logDir, `node_operations_${timestamp}.log`);
            fs.renameSync(this.logFilePath, archivePath);
        }
    }

    private writeLog(level: string, txHash: string, message: string): void {
        this.rotateLogIfNeeded();
        const timestamp = new Date().toISOString();
        const logEntry = `[${timestamp}] [${level}] [Tx: ${txHash}] ${message}\n`;
        fs.appendFileSync(this.logFilePath, logEntry, 'utf8');
    }
}