/**
 * Memoization cache for heavy crypto conversion operations
 * Limits cache size to prevent memory bloat in high-throughput loops
 */
const CACHE_LIMIT = 1000;
const conversionCache = new Map<string, string>();

export const formatCryptoValue = (value: bigint, decimals: number): string => {
  const cacheKey = `${value.toString()}:${decimals}`;

  if (conversionCache.has(cacheKey)) {
    return conversionCache.get(cacheKey)!;
  }

  if (conversionCache.size >= CACHE_LIMIT) {
    const firstKey = conversionCache.keys().next().value;
    conversionCache.delete(firstKey);
  }

  const divisor = 10n ** BigInt(decimals);
  const integerPart = value / divisor;
  const fractionalPart = (value % divisor).toString().padStart(decimals, '0');
  
  const result = `${integerPart}.${fractionalPart}`;
  
  conversionCache.set(cacheKey, result);
  return result;
};

export const batchProcessOperations = <T, R>(items: T[], fn: (item: T) => R): R[] => {
  // Optimized iteration using local cache friendly loop
  const results: R[] = new Array(items.length);
  for (let i = 0; i < items.length; i++) {
    results[i] = fn(items[i]);
  }
  return results;
};