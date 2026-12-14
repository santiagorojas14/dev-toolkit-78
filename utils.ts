export interface RetryConfig {
  maxAttempts: number;
  delayMs: number;
  backoffFactor: number;
}

export const DEFAULT_RETRY_CONFIG: RetryConfig = {
  maxAttempts: 3,
  delayMs: 1000,
  backoffFactor: 2,
};

export async function withRetry<T>(
  operation: () => Promise<T>,
  config: RetryConfig = DEFAULT_RETRY_CONFIG
): Promise<T> {
  let attempt = 1;
  let currentDelay = config.delayMs;

  while (true) {
    try {
      return await operation();
    } catch (error) {
      if (attempt >= config.maxAttempts) {
        throw new Error(`Operation failed after ${attempt} attempts. Last error: ${error instanceof Error ? error.message : String(error)}`);
      }
      
      await new Promise((resolve) => setTimeout(resolve, currentDelay));
      attempt++;
      currentDelay *= config.backoffFactor;
    }
  }
}