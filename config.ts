interface AppConfig {
  rpcUrl: string;
  chainId: number;
  retryLimit: number;
}

const DEFAULT_CONFIG: AppConfig = {
  rpcUrl: 'https://mainnet.infura.io/v3/default',
  chainId: 1,
  retryLimit: 3,
};

/**
 * Merges environment variables with default configuration
 */
export function loadConfig(overrides: Partial<AppConfig> = {}): AppConfig {
  return {
    rpcUrl: process.env.RPC_URL || overrides.rpcUrl || DEFAULT_CONFIG.rpcUrl,
    chainId: Number(process.env.CHAIN_ID) || overrides.chainId || DEFAULT_CONFIG.chainId,
    retryLimit: Number(process.env.RETRY_LIMIT) || overrides.retryLimit || DEFAULT_CONFIG.retryLimit,
  };
}

export type { AppConfig };