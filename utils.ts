export enum ErrorCode {
  INSUFFICIENT_FUNDS = 'INSUFFICIENT_FUNDS',
  REORG_DETECTED = 'REORG_DETECTED',
  STALE_PRICE_FEED = 'STALE_PRICE_FEED',
  SLIPPAGE_EXCEEDED = 'SLIPPAGE_EXCEEDED',
  UNSUPPORTED_NETWORK = 'UNSUPPORTED_NETWORK'
}

export interface CryptoError {
  code: ErrorCode;
  message: string;
  timestamp: number;
}

/**
 * Detects specific crypto edge cases from raw error strings\