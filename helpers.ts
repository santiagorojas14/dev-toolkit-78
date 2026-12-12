export class CryptoError extends Error {
  constructor(public message: string, public code: string) {
    super(message);
    this.name = 'CryptoError';
  }
}

/**
 * Safely parses raw network responses into expected types.
 */
export function safeJsonParse<T>(data: string): T {
  try {
    return JSON.parse(data) as T;
  } catch (error) {
    throw new CryptoError('Malformed JSON payload received', 'PARSE_ERR');
  }
}

/**
 * Validates transaction hex strings for protocol integrity.
 */
export function validateHex(input: string): boolean {
  if (!input || typeof input !== 'string') return false;
  const hexRegex = /^[0-9a-fA-F]+$/;
  return hexRegex.test(input) && input.length % 2 === 0;
}

/**
 * Wraps async calls with basic circuit breaker logic.
 */
export async function handleRequest<T>(fn: () => Promise<T>): Promise<T | null> {
  try {
    return await fn();
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown network failure';
    console.error(`[dev-toolkit-78] Request execution error: ${message}`);
    return null;
  }
}