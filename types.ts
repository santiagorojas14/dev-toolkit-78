/**
 * Represents the core asset configuration for dev-toolkit-78
 */
export interface AssetConfig {
  readonly symbol: string;
  readonly chainId: number;
  readonly decimals: number;
  readonly address: `0x${string}`;
}

/**
 * Standardized response for price oracle queries
 */
export interface PriceUpdate {
  readonly asset: string;
  readonly price: bigint;
  readonly timestamp: number;
  readonly signature: string;
}

/**
 * Transaction status constants for wallet interactions
 */
export enum TxStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  FAILED = 'FAILED',
}

/**
 * Unified interface for crypto network events
 */
export interface NetworkEvent {
  readonly type: 'transfer' | 'approval' | 'mint';
  readonly hash: `0x${string}`;
  readonly sender: `0x${string}`;
  readonly amount: bigint;
  readonly status: TxStatus;
}

export type Nullable<T> = T | null | undefined;

export interface ProviderOptions {
  readonly rpcUrl: string;
  readonly timeoutMs: number;
  readonly retries: number;
}