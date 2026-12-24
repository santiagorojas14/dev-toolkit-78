import { readFileSync } from 'fs';

interface CryptoConfig {
  rpcUrl: string;
  retryAttempts: number;
  timeoutMs: number;
}

const DEFAULT_CONFIG: CryptoConfig = {
  rpcUrl: 'https://mainnet.infura.io/v3/default',
  retryAttempts: 3,
  timeoutMs: 5000
};

/**
 * Loads configuration from a JSON file, merging with defaults.
 */
export function loadConfig(path?: string): CryptoConfig {
  if (!path) return DEFAULT_CONFIG;

  try {
    const fileContent = readFileSync(path, 'utf-8');
    const parsed = JSON.parse(fileContent);
    return { ...DEFAULT_CONFIG, ...parsed };
  } catch (error) {
    console.error('Failed to load config, falling back to defaults:', error);
    return DEFAULT_CONFIG;
  }
}

export const activeConfig = loadConfig(process.env.CONFIG_PATH);