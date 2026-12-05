/**
 * Configuration constants for dev-toolkit-78 crypto service.
 * Defines chain IDs, RPC endpoints, and transaction limits.
 */

export interface NetworkConfig {
  chainId: number;
  rpcUrl: string;
  gasLimit: bigint;
}

export const NETWORKS: Record<string, NetworkConfig> = {
  mainnet: {
    chainId: 1,
    rpcUrl: 'https://mainnet.infura.io/v3/',
    gasLimit: 21000n,
  },
  sepolia: {
    chainId: 11155111,
    rpcUrl: 'https://sepolia.infura.io/v3/',
    gasLimit: 30000n,
  },
};

/**
 * Operational constants for protocol interactions.
 */
export const DEFAULT_TIMEOUT_MS: number = 5000;
export const RETRY_ATTEMPTS: number = 3;

/**
 * Supported token symbols for internal validation.
 */
export enum TokenSymbol {
  ETH = 'ETH',
  USDC = 'USDC',
  DAI = 'DAI',
}

export const SUPPORTED_TOKENS: TokenSymbol[] = [
  TokenSymbol.ETH,
  TokenSymbol.USDC,
  TokenSymbol.DAI,
];

export const getNetworkConfig = (networkName: string): NetworkConfig => {
  const config = NETWORKS[networkName];
  if (!config) {
    throw new Error(`Unsupported network: ${networkName}`);
  }
  return config;
};