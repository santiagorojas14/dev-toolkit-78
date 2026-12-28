/**
 * Memoization cache for heavy crypto conversion operations
 * Prevents redundant calculations in main transaction loop
 */
const conversionCache = new Map<string, string>();

export const formatCryptoValue = (value: string, precision: number = 8): string => {
  const cacheKey = `${value}-${precision}`;

  if (conversionCache.has(cacheKey)) {
    return conversionCache.get(cacheKey)!;
  }

  // Simulate intensive BigInt processing for precision adjustment
  const raw = BigInt(value);
  const divisor = BigInt(10 ** precision);
  const formatted = (raw / divisor).toString() + '.' + (raw % divisor).toString().padStart(precision, '0');

  // Cache eviction policy to prevent memory leaks
  if (conversionCache.size > 1000) {
    const firstKey = conversionCache.keys().next().value;
    conversionCache.delete(firstKey);
  }

  conversionCache.set(cacheKey, formatted);
  return formatted;
};

export const batchProcessTransactions = <T>(items: T[], chunkSize: number = 50): T[][] => {
  const chunks: T[][] = [];
  for (let i = 0; i < items.length; i += chunkSize) {
    chunks.push(items.slice(i, i + chunkSize));
  }
  return chunks;
};