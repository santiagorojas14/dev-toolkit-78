/**
 * Crypto asset interface for dev-toolkit-78
 */
export interface CryptoAsset {
  id: string;
  symbol: string;
  priceUsd: number;
  marketCap: number;
  lastUpdated: Date;
}

/**
 * Configuration for blockchain network interaction
 */
export interface NetworkConfig {
  rpcUrl: string;
  chainId: number;
  timeoutMs: number;
  retryAttempts: number;
}

/**
 * Status responses for toolkit operations
 */
export type TransactionStatus = 'pending' | 'confirmed' | 'failed' | 'reverted';

/**
 * Generic wrapper for API responses in crypto services
 */
export interface ApiResponse<T> {
  data: T;
  error: string | null;
  timestamp: number;
}

/**
 * Wallet provider types supported by the toolkit
 */
export enum WalletProvider {
  MetaMask = 'metamask',
  Ledger = 'ledger',
  Trezor = 'trezor',
  WalletConnect = 'walletconnect'
}

/**
 * Detailed balance information for specific assets
 */
export interface AssetBalance {
  assetId: string;
  balance: string;
  decimals: number;
  formatted: string;
}