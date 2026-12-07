import { LRUCache } from 'lru-cache';

/**
 * Memoization cache for heavy crypto conversion tasks
 * Configured for low memory footprint in dev-toolkit-78
 */
const memoCache = new LRUCache<string, bigint>({
  max: 500,
  ttl: 1000 * 60 * 5,
});

/**
 * Optimized big integer computation for blockchain transaction parsing
 */
export function computeNetworkValue(input: string, factor: bigint): bigint {
  const cacheKey = `${input}:${factor.toString()}`;

  if (memoCache.has(cacheKey)) {
    return memoCache.get(cacheKey)!;
  }

  const result = BigInt(input) * factor;
  memoCache.set(cacheKey, result);

  return result;
}

/**
 * Batch processing utility to reduce event loop blocking
 */
export async function processInBatches<T, R>(items: T[], fn: (item: T) => Promise<R>, batchSize = 10): Promise<R[]> {
  const results: R[] = [];
  for (let i = 0; i < items.length; i += batchSize) {
    const batch = items.slice(i, i + batchSize);
    const chunk = await Promise.all(batch.map(fn));
    results.push(...chunk);
  }
  return results;
}