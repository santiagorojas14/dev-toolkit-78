/**
 * Defines the configuration structure for a blockchain network.
 */
export interface NetworkConfig {
  /** Unique identifier for the blockchain network */
  chainId: number;
  /** Provider endpoint for JSON-RPC communication */
  rpcUrl: string;
  /** Base URL for the block explorer website */
  explorerUrl: string;
  /** Primary native token symbol for the network */
  currencySymbol: string;
}

/**
 * Supported network keys within the crypto toolkit.
 */
export type SupportedNetwork = 'ethereum' | 'polygon' | 'bsc';

/**
 * Read-only collection of network configurations used across the application.
 */
export const NETWORK_MAP: Record<SupportedNetwork, NetworkConfig> = {
  ethereum: {
    chainId: 1,
    rpcUrl: 'https://eth-mainnet.public.blastapi.io',
    explorerUrl: 'https://etherscan.io',
    currencySymbol: 'ETH',
  },
  polygon: {
    chainId: 137,
    rpcUrl: 'https://polygon-rpc.com',
    explorerUrl: 'https://polygonscan.com',
    currencySymbol: 'MATIC',
  },
  bsc: {
    chainId: 56,
    rpcUrl: 'https://bsc-dataseed.binance.org/',
    explorerUrl: 'https://bscscan.com',
    currencySymbol: 'BNB',
  },
};

/**
 * Accessor for specific network parameters based on environment name.
 * @param network The target network identifier from supported list.
 * @returns The configuration object containing RPC and chain data.
 */
export function getConfig(network: SupportedNetwork): NetworkConfig {
  return NETWORK_MAP[network];
}