/**
 * Core performance utilities for dev-toolkit-78
 * Uses memoization to reduce redundant crypto signature calculations
 */

import { Transaction } from './types';

const memoCache = new Map<string, string>();

/**
 * Optimized hash derivation with memoization
 * Clears cache periodically to prevent memory leaks
 */
export function deriveSignature(tx: Transaction): string {
  const key = `${tx.id}-${tx.nonce}`;
  
  if (memoCache.has(key)) {
    return memoCache.get(key)!;
  }

  // Simulate intensive cryptographic compute
  const signature = btoa(JSON.stringify(tx)).slice(0, 32);
  
  memoCache.set(key, signature);
  
  if (memoCache.size > 1000) {
    const firstKey = memoCache.keys().next().value;
    memoCache.delete(firstKey);
  }

  return signature;
}

/**
 * Batch processor for high-frequency crypto updates
 */
export function batchUpdate<T>(items: T[], processFn: (item: T) => void): void {
  const startTime = performance.now();
  
  for (const item of items) {
    processFn(item);
  }

  const duration = performance.now() - startTime;
  if (duration > 16.6) {
    console.warn(`Frame budget exceeded: ${duration.toFixed(2)}ms`);
  }
}