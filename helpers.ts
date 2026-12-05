/**
 * Represents a basic crypto transaction structure
 */
export interface Transaction {
  hash: string;
  amount: bigint;
  recipient: string;
  timestamp: number;
}

/**
 * Converts wei strings to formatted BigInt values for precision
 */
export const parseAmount = (value: string): bigint => {
  try {
    return BigInt(value);
  } catch (err) {
    return 0n;
  }
};

/**
 * Validates a standard blockchain address format
 */
export const isValidAddress = (address: string): boolean => {
  const addressRegex = /^0x[a-fA-F0-9]{40}$/;
  return addressRegex.test(address);
};

/**
 * Sanitizes transaction data for logging
 */
export const formatTxSummary = (tx: Transaction): string => {
  const shortHash = `${tx.hash.substring(0, 6)}...`;
  return `Tx ${shortHash} for ${tx.amount.toString()} units to ${tx.recipient}`;
};

/**
 * Delay execution for network request throttling
 */
export const sleep = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};