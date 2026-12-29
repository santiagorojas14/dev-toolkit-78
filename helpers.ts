export class CryptoError extends Error {
  constructor(message: string, public code: string, public retryable: boolean = false) {
    super(message);
    this.name = 'CryptoError';
  }
}

export function handleTransactionError(error: unknown): never {
  if (error instanceof CryptoError) {
    throw error;
  }
  
  if (error instanceof Error) {
    if (error.message.includes('insufficient funds')) {
      throw new CryptoError('Wallet balance too low for gas and value', 'INSUFFICIENT_FUNDS', false);
    }
    if (error.message.includes('nonce too low') || error.message.includes('replacement underpriced')) {
      throw new CryptoError('Transaction nonce conflict, retry recommended', 'NONCE_CONFLICT', true);
    }
    if (error.message.includes('timeout') || error.message.includes('NETWORK_ERROR')) {
      throw new CryptoError('RPC node connection timed out', 'NETWORK_TIMEOUT', true);
    }
    throw new CryptoError(error.message, 'UNKNOWN_TRANSACTION_ERROR', false);
  }

  throw new CryptoError('An unexpected non-error object was thrown', 'UNKNOWN_FATAL', false);
}

export async function withRetry<T>(fn: () => Promise<T>, maxRetries: number = 3, delayMs: number = 1000): Promise<T> {
  let attempt = 0;
  while (true) {
    try {
      return await fn();
    } catch (error) {
      attempt++;
      try {
        handleTransactionError(error);
      } catch (handledError) {
        if (handledError instanceof CryptoError && handledError.retryable && attempt < maxRetries) {
          await new Promise(resolve => setTimeout(resolve, delayMs * attempt));
          continue;
        }
        throw handledError;
      }
    }
  }
}