import { readFileSync } from 'fs';

interface AppConfig {
  rpcUrl: string;
  retryAttempts: number;
  debugMode: boolean;
}

const DEFAULT_CONFIG: AppConfig = {
  rpcUrl: 'https://mainnet.infura.io/v3/default',
  retryAttempts: 3,
  debugMode: false,
};

/**
 * Load configuration from json file with fallback to defaults
 */
export function loadConfig(path?: string): AppConfig {
  if (!path) return DEFAULT_CONFIG;

  try {
    const rawData = readFileSync(path, 'utf-8');
    const parsed: Partial<AppConfig> = JSON.parse(rawData);
    
    return {
      ...DEFAULT_CONFIG,
      ...parsed
    };
  } catch (error) {
    console.warn(`Failed to load config at ${path}, using defaults`);
    return DEFAULT_CONFIG;
  }
}

/**
 * Validate critical crypto network settings
 */
export function validateConfig(config: AppConfig): boolean {
  return config.rpcUrl.startsWith('https://');
}