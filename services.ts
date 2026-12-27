interface TransactionRequest {
  asset: string;
  amount: number;
  address: string;
}

/**
 * Validates incoming crypto transactions before processing
 */
export function validateTransaction(data: any): data is TransactionRequest {
  if (typeof data !== 'object' || data === null) return false;
  if (typeof data.asset !== 'string' || data.asset.length < 3) return false;
  if (typeof data.amount !== 'number' || data.amount <= 0) return false;
  if (typeof data.address !== 'string' || data.address.length < 26) return false;
  return true;
}

export async function processQueue(requests: unknown[]): Promise<void> {
  for (const req of requests) {
    try {
      if (!validateTransaction(req)) {
        console.error('Invalid transaction schema detected', req);
        continue;
      }

      // Proceed with blockchain execution
      console.log(`Processing ${req.amount} of ${req.asset} to ${req.address}`);
    } catch (err) {
      console.error('Execution failure during processing loop', err);
    }
  }
}