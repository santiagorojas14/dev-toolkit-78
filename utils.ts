export interface RetryOptions {
  maxAttempts?: number;
  delayMs?: number;
  backoffFactor?: number;
}

export async function withRetry<T>(
  operation: () => Promise<T>,
  options: RetryOptions = {}
): Promise<T> {
  const maxAttempts = options.maxAttempts ?? 3;
  const delayMs = options.delayMs ?? 1000;
  const backoffFactor = options.backoffFactor ?? 2;

  let currentAttempt = 1;
  let currentDelay = delayMs;

  while (true) {
    try {
      return await operation();
    } catch (error) {
      if (currentAttempt >= maxAttempts) {
        throw new Error(`Operation failed after ${maxAttempts} attempts. Last error: ${error instanceof Error ? error.message : String(error)}`);
      }
      
      console.warn(`Attempt ${currentAttempt} failed, retrying in ${currentDelay}ms...`);
      await new Promise((resolve) => setTimeout(resolve, currentDelay));
      
      currentAttempt++;
      currentDelay *= backoffFactor;
    }
  }
}