export interface WalletAddress {
  address: string;
  network: 'ethereum' | 'solana' | 'bitcoin';
  isHardware: boolean;
}

export interface TransactionRecord {
  id: string;
  sender: string;
  recipient: string;
  amount: bigint;
  timestamp: number;
  status: 'pending' | 'confirmed' | 'failed';
}

export interface MarketPrice {
  symbol: string;
  priceUsd: number;
  volume24h: number;
  lastUpdated: Date;
}

export type NetworkConfig = {
  rpcUrl: string;
  chainId: number;
  explorerUrl: string;
};

export type CryptoAsset = {
  ticker: string;
  decimals: number;
  contractAddress?: string;
};