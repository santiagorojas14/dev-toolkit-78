export interface RetryConfig {
  maxAttempts: number;
  delayMs: number;
}

/**
 * executes an async operation with exponential backoff
 * utilized for unstable crypto rpc endpoints
 */
export async function withRetry<T>(
  operation: () => Promise<T>,
  config: RetryConfig = { maxAttempts: 3, delayMs: 1000 }
): Promise<T> {
  let lastError: unknown;

  for (let attempt = 1; attempt <= config.maxAttempts; attempt++) {
    try {
      return await operation();
    } catch (err) {
      lastError = err;
      if (attempt < config.maxAttempts) {
        const backoff = config.delayMs * Math.pow(2, attempt - 1);
        await new Promise((resolve) => setTimeout(resolve, backoff));
      }
    }
  }

  throw lastError;
}