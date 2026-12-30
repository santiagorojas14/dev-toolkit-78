export interface AppConfig {
  rpcUrl: string;
  chainId: number;
  retryAttempts: number;
}

const DEFAULTS: AppConfig = {
  rpcUrl: 'https://mainnet.infura.io/v3/default',
  chainId: 1,
  retryAttempts: 3
};

/**
 * Merges user-provided config with default values
 * for crypto infrastructure stability
 */
export function loadConfig(userConfig: Partial<AppConfig> = {}): AppConfig {
  return {
    ...DEFAULTS,
    ...userConfig
  };
}

/**
 * Validates required chain parameters
 */
export function validateConfig(config: AppConfig): boolean {
  if (!config.rpcUrl.startsWith('http')) {
    return false;
  }
  return config.chainId > 0;
}