import * as fs from 'fs';

interface AppConfig {
  rpcUrl: string;
  retryAttempts: number;
  chainId: number;
}

const DEFAULT_CONFIG: AppConfig = {
  rpcUrl: 'https://api.mainnet-beta.solana.com',
  retryAttempts: 3,
  chainId: 101,
};

/**
 * Load application configuration from disk with defaults
 */
export function loadConfig(path: string = './config.json'): AppConfig {
  try {
    if (!fs.existsSync(path)) {
      return DEFAULT_CONFIG;
    }

    const fileContent = fs.readFileSync(path, 'utf-8');
    const userConfig = JSON.parse(fileContent);

    // Merge user config with defaults for missing keys
    return { ...DEFAULT_CONFIG, ...userConfig };
  } catch (error) {
    console.error(`Failed to load config at ${path}, using defaults:`, error);
    return DEFAULT_CONFIG;
  }
}

/**
 * Validate required configuration fields
 */
export function validateConfig(config: AppConfig): boolean {
  return !!(config.rpcUrl && config.chainId > 0);
}