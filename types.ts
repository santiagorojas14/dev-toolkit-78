export type ChainId = 'ethereum' | 'solana' | 'polygon' | 'arbitrum';

export interface TokenAmount {
  raw: string;
  decimals: number;
  formatted: number;
  symbol: string;
}

export interface CryptoTransaction {
  txHash: string;
  chain: ChainId;
  sender: string;
  recipient: string;
  amount: TokenAmount;
  timestamp: number;
  fee: TokenAmount;
}

export interface WalletPortfolio {
  address: string;
  chain: ChainId;
  totalValueUsd: number;
  tokens: TokenAmount[];
  lastUpdated: Date;
}

export type PriceFeedData = {
  [symbol: string]: {
    priceUsd: number;
    change24h: number;
    source: string;
  };
};