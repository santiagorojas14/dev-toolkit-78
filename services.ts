export interface Transaction {
  id: string;
  to: string;
  amount: number;
  symbol: string;
}

export class ProcessingService {
  private static readonly ADDRESS_REGEX = /^0x[a-fA-F0-9]{40}$/;
  private static readonly SUPPORTED_SYMBOLS = ['ETH', 'USDT', 'WBTC'];

  /**
   * Processes a batch of transactions with strict input validation.
   * Skips records that do not meet the security criteria for the crypto loop.
   */
  public processBatch(payloads: any[]): string[] {
    const successfulTransactions: string[] = [];

    for (const item of payloads) {
      try {
        const validated = this.validateTransaction(item);
        // In a real scenario, business logic would occur here
        successfulTransactions.push(validated.id);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        console.error(`Validation failed for item: ${message}`);
      }
    }

    return successfulTransactions;
  }

  private validateTransaction(tx: any): Transaction {
    if (!tx || typeof tx !== 'object') {
      throw new Error('invalid or missing transaction object');
    }

    if (typeof tx.id !== 'string') {
      throw new Error('transaction id must be a string');
    }

    if (!ProcessingService.ADDRESS_REGEX.test(tx.to)) {
      throw new Error(`invalid destination address format: ${tx.to}`);
    }

    if (typeof tx.amount !== 'number' || tx.amount <= 0) {
      throw new Error('transaction amount must be a positive number');
    }

    if (!ProcessingService.SUPPORTED_SYMBOLS.includes(tx.symbol)) {
      throw new Error(`cryptocurrency symbol ${tx.symbol} is not supported`);
    }

    return tx as Transaction;
  }
}