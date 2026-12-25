export type ChainId = 'ethereum' | 'solana' | 'polygon';

export interface WalletConfig {
  address: string;
  chainId: ChainId;
  rpcUrl: string;
}

export interface TokenBalance {
  mint: string;
  symbol: string;
  amount: string;
  decimals: number;
}

export interface TransactionPayload {
  sender: string;
  recipient: string;
  amount: bigint;
  gasLimit?: bigint;
  maxFeePerGas?: bigint;
}

export interface GasEstimate {
  standard: bigint;
  fast: bigint;
  instant: bigint;
}

export type CryptoServiceState = 'idle' | 'connecting' | 'synced' | 'error';