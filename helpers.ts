/**
 * Core performance utilities for dev-toolkit-78
 * Implements memoization and batch processing for crypto data
 */

export const memoize = <T, R>(fn: (arg: T) => R): ((arg: T) => R) => {
  const cache = new Map<T, R>();
  return (arg: T): R => {
    if (cache.has(arg)) {
      return cache.get(arg)!;
    }
    const result = fn(arg);
    cache.set(arg, result);
    return result;
  };
};

export const batchProcess = <T, R>(items: T[], processor: (batch: T[]) => Promise<R[]>, size: number = 50): Promise<R[]> => {
  const results: R[] = [];
  const processChunks = async (index: number): Promise<void> => {
    if (index >= items.length) return;
    const chunk = items.slice(index, index + size);
    const chunkResults = await processor(chunk);
    results.push(...chunkResults);
    await processChunks(index + size);
  };

  return processChunks(0).then(() => results);
};

export const throttle = <T extends (...args: any[]) => any>(fn: T, limit: number): T => {
  let lastRun = 0;
  return ((...args: any[]) => {
    const now = Date.now();
    if (now - lastRun >= limit) {
      lastRun = now;
      return fn(...args);
    }
  }) as T;
};