export interface PriceData {
  pair: string;
  lastPrice: number;
  timestamp: number;
}

/**
 * Normalizes raw blockchain price data for UI consumption
 * @param raw - The raw numeric response from the chain
 * @param pair - The ticker symbol string
 * @returns Formatted PriceData object
 */
export const formatPrice = (raw: number, pair: string): PriceData => {
  return {
    pair: pair.toUpperCase(),
    lastPrice: Number(raw.toFixed(8)),
    timestamp: Date.now(),
  };
};

/**
 * Calculates the slippage tolerance impact
 * @param expected - Expected price execution
 * @param actual - Realized price after execution
 * @returns Percentage difference as a decimal
 */
export const calculateSlippage = (expected: number, actual: number): number => {
  if (expected === 0) return 0;
  return Math.abs((actual - expected) / expected);
};

/**
 * Validates crypto wallet address format basics
 * @param address - The string wallet address to check
 * @returns Boolean validity status
 */
export const isValidAddress = (address: string): boolean => {
  const ethRegex = /^0x[a-fA-F0-9]{40}$/;
  return ethRegex.test(address);
};