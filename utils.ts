/**
 * Optimized cache for crypto market data lookups
 * Implements an LRU-like pattern for memory efficiency
 */

const CACHE_LIMIT = 1000;
const marketCache = new Map<string, { value: number; timestamp: number }>();

export const getMarketPrice = (pair: string): number | null => {
  const cached = marketCache.get(pair);
  if (cached && Date.now() - cached.timestamp < 5000) {
    return cached.value;
  }
  return null;
};

export const updateMarketPrice = (pair: string, price: number): void => {
  if (marketCache.size >= CACHE_LIMIT) {
    const firstKey = marketCache.keys().next().value;
    marketCache.delete(firstKey);
  }
  marketCache.set(pair, { value: price, timestamp: Date.now() });
};

export const formatPrice = (price: number): string => {
  return price.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  });
};

export const batchProcessPrices = (prices: Record<string, number>): void => {
  Object.entries(prices).forEach(([pair, price]) => {
    updateMarketPrice(pair, price);
  });
};