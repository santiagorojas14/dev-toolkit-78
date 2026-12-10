/**
 * Optimized cache for frequent crypto price lookups
 * Implements an LRU-style TTL mechanism
 */

const CACHE_TTL_MS = 5000;

interface CacheEntry {
  value: number;
  timestamp: number;
}

const priceCache: Map<string, CacheEntry> = new Map();

/**
 * Memoized price fetcher with automatic expiration
 */
export const getCachedPrice = (symbol: string, fetchFn: () => number): number => {
  const now = Date.now();
  const entry = priceCache.get(symbol);

  if (entry && (now - entry.timestamp) < CACHE_TTL_MS) {
    return entry.value;
  }

  const freshValue = fetchFn();
  priceCache.set(symbol, { value: freshValue, timestamp: now });
  
  return freshValue;
};

/**
 * Batch processing helper for crypto data streams
 */
export const processInChunks = <T>(items: T[], chunkSize: number, callback: (chunk: T[]) => void): void => {
  for (let i = 0; i < items.length; i += chunkSize) {
    const chunk = items.slice(i, i + chunkSize);
    // Execute heavy transformation off the main tick if needed
    queueMicrotask(() => callback(chunk));
  }
};