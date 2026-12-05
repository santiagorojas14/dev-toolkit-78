/**
 * Configuration constants for dev-toolkit-78 crypto service.
 * Defines network endpoints and chain-specific constants.
 */

export interface NetworkConfig {
  readonly chainId: number;
  readonly rpcUrl: string;
  readonly timeoutMs: number;
  readonly retryAttempts: number;
}

/**
 * Mainnet production configuration for Ethereum and Layer 2s
 */
export const PRODUCTION_CONFIG: Record<string, NetworkConfig> = {
  mainnet: {
    chainId: 1,
    rpcUrl: 'https://cloudflare-eth.com',
    timeoutMs: 30000,
    retryAttempts: 3,
  },
  optimism: {
    chainId: 10,
    rpcUrl: 'https://mainnet.optimism.io',
    timeoutMs: 15000,
    retryAttempts: 5,
  }
};

/**
 * Environment constants for service operations
 */
export const MAX_GAS_LIMIT: bigint = 5000000n;
export const DEFAULT_GAS_PRICE_GWEI: number = 20;

export const getProviderUrl = (network: string): string => {
  const config = PRODUCTION_CONFIG[network];
  if (!config) {
    throw new Error(`Unsupported network: ${network}`);
  }
  return config.rpcUrl;
};