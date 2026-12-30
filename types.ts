export type ChainId = 'ethereum' | 'solana' | 'bitcoin' | 'polygon';

export interface TokenAmount {
  readonly raw: string;
  readonly decimals: number;
  readonly symbol: string;
}

export interface CryptoTransaction {
  readonly txHash: string;
  readonly chain: ChainId;
  readonly sender: string;
  readonly recipient: string;
  readonly value: TokenAmount;
  readonly timestamp: number;
  readonly fee: TokenAmount;
}

export interface GasEstimate {
  readonly standard: string;
  readonly fast: string;
  readonly instant: string;
  readonly baseFeePerGas: string;
}

export type PriceOracleFeed = Record<string, number>;
