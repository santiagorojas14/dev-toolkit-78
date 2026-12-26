/**
 * Core interface for cryptographic asset representations
 * used throughout dev-toolkit-78.
 */
export interface CryptoAsset {
  readonly id: string;
  readonly symbol: string;
  readonly decimals: number;
  readonly chainId: number;
}

/**
 * Standardized result structure for price ticker fetches
 */
export interface TickerResult {
  readonly symbol: string;
  readonly price: number;
  readonly timestamp: number;
  readonly source: string;
}

/**
 * Configuration schema for exchange connection endpoints
 */
export interface ExchangeConfig {
  readonly apiKey: string;
  readonly apiSecret: string;
  readonly timeoutMs: number;
  readonly isProduction: boolean;
}

/**
 * Type definition for wallet balance tracking
 */
export type BalanceMap = Record<string, number>;

/**
 * Union type for transaction status enums
 */
export type TransactionStatus = 'pending' | 'confirmed' | 'failed' | 'cancelled';

/**
 * Transaction object including metadata for blockchain tracking
 */
export interface TransactionEntry {
  readonly hash: string;
  readonly amount: number;
  readonly status: TransactionStatus;
  readonly createdAt: Date;
}