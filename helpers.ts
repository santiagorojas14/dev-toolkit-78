/**
 * Retries a network operation with exponential backoff.
 * Useful for fluctuating crypto RPC connectivity.
 */
export async function withRetry<T>(
  fn: () => Promise<T>,
  retries: number = 3,
  delayMs: number = 1000
): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    if (retries <= 0) {
      throw error;
    }

    await new Promise((resolve) => setTimeout(resolve, delayMs));

    return withRetry(fn, retries - 1, delayMs * 2);
  }
}

/**
 * Helper to determine if an error is network-related.
 */
export const isNetworkError = (err: any): boolean => {
  const networkErrors = ['ECONNRESET', 'ETIMEDOUT', 'ECONNREFUSED'];
  return err?.code !== undefined && networkErrors.includes(err.code);
};