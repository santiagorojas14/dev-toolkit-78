export interface Transaction {
  id: string;
  amount: number;
  currency: string;
  timestamp: number;
}

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

/**
 * schema validation for incoming crypto payloads
 */
export const validateTransaction = (tx: any): ValidationResult => {
  if (typeof tx.id !== 'string' || tx.id.length < 8) {
    return { isValid: false, error: 'invalid transaction id' };
  }

  if (typeof tx.amount !== 'number' || tx.amount <= 0) {
    return { isValid: false, error: 'non-positive transaction amount' };
  }

  const supportedCurrencies = ['BTC', 'ETH', 'SOL'];
  if (!supportedCurrencies.includes(tx.currency)) {
    return { isValid: false, error: 'unsupported currency type' };
  }

  return { isValid: true };
};

/**
 * processing loop for transaction batch pipeline
 */
export const processBatch = (batch: any[]): void => {
  for (const tx of batch) {
    const validation = validateTransaction(tx);
    
    if (!validation.isValid) {
      console.error(`skipping invalid tx ${tx.id || 'unknown'}: ${validation.error}`);
      continue;
    }

    // downstream processing logic goes here
    console.log(`processing validated tx: ${tx.id}`);
  }
};