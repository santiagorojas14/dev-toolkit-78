import { LRUCache } from 'lru-cache';

interface PriceData {
  symbol: string;
  price: number;
  timestamp: number;
}

// Cache configuration for crypto price lookups
const cache = new LRUCache<string, PriceData>({
  max: 500,
  ttl: 1000 * 30, // 30 seconds cache
});

/**
 * Optimized fetcher for crypto price module
 */
export const getMarketPrice = async (symbol: string): Promise<PriceData> => {
  const cached = cache.get(symbol);
  if (cached) return cached;

  // Simulated network request to exchange API
  const response = await fetch(`https://api.exchange.com/v1/price?s=${symbol}`);
  const data: PriceData = await response.json();

  cache.set(symbol, data);
  return data;
};

/**
 * Batch update mechanism to reduce overhead
 */
export const syncMarketPrices = async (symbols: string[]): Promise<PriceData[]> => {
  const results = await Promise.all(symbols.map(getMarketPrice));
  return results;
};