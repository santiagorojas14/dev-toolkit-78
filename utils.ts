export interface CryptoTransaction {
  id: string;
  sender: string;
  recipient: string;
  amount: number;
  timestamp: number;
  fee: number;
}

export interface WalletBalance {
  address: string;
  confirmed: number;
  unconfirmed: number;
  currency: string;
}

/**
 * Calculates total transaction volume including network fees.
 */
export function calculateTotalVolume(transactions: CryptoTransaction[]): number {
  return transactions.reduce((acc, tx) => acc + tx.amount + tx.fee, 0);
}

/**
 * Sanitizes a wallet address by trimming whitespace and normalizing casing.
 */
export function sanitizeWalletAddress(address: string): string {
  const trimmed = address.trim();
  if (trimmed.startsWith('0x')) {
    return '0x' + trimmed.slice(2).toLowerCase();
  }
  return trimmed;
}

/**
 * Groups wallet balances by currency type for portfolio aggregation.
 */
export function groupBalancesByCurrency(balances: WalletBalance[]): Record<string, number> {
  return balances.reduce((acc, balance) => {
    const total = balance.confirmed + balance.unconfirmed;
    acc[balance.currency] = (acc[balance.currency] || 0) + total;
    return acc;
  }, {} as Record<string, number>);
}

/**
 * Validates a crypto transaction payload for completeness and positive values.
 */
export function isValidTransaction(tx: Partial<CryptoTransaction>): boolean {
  return !!(
    tx.id &&
    tx.sender &&
    tx.recipient &&
    tx.amount !== undefined &&
    tx.amount > 0 &&
    tx.fee !== undefined &&
    tx.fee >= 0
  );
}