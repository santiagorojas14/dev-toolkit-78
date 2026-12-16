import {readFileSync} from 'fs';

export interface RpcConfig {
  endpoint: string;
  timeoutMs: number;
  maxRetries: number;
}

export function loadRpcConfig(envPath: string = './config.json'): RpcConfig {
  try {
    const raw = readFileSync(envPath, 'utf8');
    const parsed = JSON.parse(raw);
    
    if (!parsed.endpoint || typeof parsed.endpoint !== 'string') {
      throw new Error('Invalid or missing RPC endpoint in configuration');
    }
    
    return {
      endpoint: parsed.endpoint,
      timeoutMs: Number(parsed.timeoutMs) || 5000,
      maxRetries: Number(parsed.maxRetries) || 3,
    };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown parsing error';
    throw new Error(`Failed to load crypto toolkit configuration: ${message}`);
  }
}