export class CryptoConfigError extends Error {
  constructor(public message: string, public code: string) {
    super(message);
    this.name = 'CryptoConfigError';
  }
}

export interface NetworkConfig {
  rpcUrl: string;
  chainId: number;
  timeout: number;
}

/**
 * Validates environment configuration with explicit error reporting
 */
export function validateConfig(config: Partial<NetworkConfig>): NetworkConfig {
  if (!config.rpcUrl?.startsWith('https://')) {
    throw new CryptoConfigError('Invalid RPC URL schema', 'INVALID_RPC');
  }

  if (config.chainId === undefined || config.chainId <= 0) {
    throw new CryptoConfigError('Chain ID must be positive', 'INVALID_CHAIN');
  }

  return {
    rpcUrl: config.rpcUrl,
    chainId: config.chainId,
    timeout: config.timeout ?? 5000
  };
}

export const DEFAULT_CONFIG: NetworkConfig = {
  rpcUrl: 'https://mainnet.infura.io/v3/default',
  chainId: 1,
  timeout: 5000
};