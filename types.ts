export type CryptoErrorCode = 
  | 'INSUFFICIENT_FUNDS'
  | 'NETWORK_TIMEOUT'
  | 'INVALID_SIGNATURE'
  | 'RATE_LIMIT_EXCEEDED'
  | 'UNKNOWN_ERROR';

export interface CryptoError extends Error {
  code: CryptoErrorCode;
  retryable: boolean;
  timestamp: number;
}

export const createCryptoError = (
  message: string, 
  code: CryptoErrorCode,
  retryable: boolean = false
): CryptoError => {
  const error = new Error(message) as CryptoError;
  error.code = code;
  error.retryable = retryable;
  error.timestamp = Date.now();
  return error;
};

export type ServiceResponse<T> = 
  | { success: true; data: T }
  | { success: false; error: CryptoError };

export const isRetryable = (error: unknown): boolean => {
  if (error && typeof error === 'object' && 'retryable' in error) {
    return (error as CryptoError).retryable;
  }
  return false;
};