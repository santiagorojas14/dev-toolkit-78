export interface CryptoPrice {
  symbol: string;
  priceUsd: number;
  timestamp: number;
  source: string;
}

export interface MarketStats {
  volume24h: number;
  marketCap: number;
  change24h: number;
}

/**
 * Normalizes raw API response into standardized crypto types
 */
export function normalizePriceData(data: any): CryptoPrice {
  if (!data?.s || typeof data?.p !== 'number') {
    throw new Error('Invalid crypto price data structure');
  }

  return {
    symbol: String(data.s),
    priceUsd: Number(data.p),
    timestamp: Date.now(),
    source: 'dev-toolkit-78-provider'
  };
}

/**
 * Calculates percentage movement between two price points
 */
export function calculateVolatility(current: number, previous: number): number {
  if (previous === 0) return 0;
  return ((current - previous) / previous) * 100;
}

export type PriceUpdateHandler = (data: CryptoPrice) => void;