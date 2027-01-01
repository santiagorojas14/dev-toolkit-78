export interface RetryConfig {
  maxAttempts: number;
  delayMs: number;
  backoffFactor: number;
}

export async function retryOperation<T>(
  operation: () => Promise<T>,
  config: RetryConfig = { maxAttempts: 3, delayMs: 1000, backoffFactor: 2 }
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
      
      console.warn(`Attempt ${attempt} failed, retrying in ${currentDelay}ms...`);
      await new Promise(resolve => setTimeout(resolve, currentDelay));
      
      attempt++;
      currentDelay *= config.backoffFactor;
    }
  }
}