/**
 * Represents a basic crypto transaction structure
 */
export interface Transaction {
  id: string;
  amount: number;
  currency: 'BTC' | 'ETH' | 'SOL';
  timestamp: number;
}

/**
 * Formats a transaction amount to a fixed precision string
 * @param amount - Raw numeric value
 * @param precision - Number of decimal places
 */
export const formatAmount = (amount: number, precision: number = 8): string => {
  return amount.toFixed(precision);
};

/**
 * Validates crypto address format using basic regex constraints
 * @param address - Wallet string identifier
 */
export const isValidAddress = (address: string): boolean => {
  const addressRegex = /^(0x)?[0-9a-fA-F]{40}$/;
  return addressRegex.test(address);
};

/**
 * Calculates transaction fees based on network congestion multiplier
 * @param baseFee - The initial fee provided by protocol
 * @param multiplier - Gas price adjustment factor
 */
export const calculateNetworkFee = (baseFee: number, multiplier: number): number => {
  return baseFee * Math.max(1, multiplier);
};

/**
 * Sanitizes data inputs for transaction logging
 */
export const sanitizeTransaction = (tx: Transaction): Partial<Transaction> => {
  const { id, amount, currency } = tx;
  return { id, amount, currency };
};