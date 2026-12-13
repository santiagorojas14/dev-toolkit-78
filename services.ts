export class CryptoServiceError extends Error {
  constructor(public message: string, public code: string, public retryable: boolean = false) {
    super(message);
    this.name = 'CryptoServiceError';
  }
}

export interface TransactionResult {
  txHash: string;
  status: 'confirmed' | 'failed';
}

export async function broadcastTransaction(signedTx: string): Promise<TransactionResult> {
  try {
    const response = await fetch('/api/v1/broadcast', {
      method: 'POST',
      body: JSON.stringify({ tx: signedTx }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const isRetryable = response.status >= 500 || response.status === 429;
      throw new CryptoServiceError(
        errorData.message || 'Broadcast failed',
        `ERR_${response.status}`,
        isRetryable
      );
    }

    return await response.json();
  } catch (err) {
    if (err instanceof CryptoServiceError) throw err;
    
    // Handle network timeout or DNS failures as non-critical retryable errors
    throw new CryptoServiceError(
      'Network connectivity issue',
      'NETWORK_FAILURE',
      true
    );
  }
}