export interface TokenPrice {
  symbol: string;
  priceUsd: number;
  timestamp: number;
}

/**
 * Calculates the weighted average price from a list of exchange feeds
 */
export const calculateAveragePrice = (prices: TokenPrice[]): number => {
  if (prices.length === 0) return 0;
  const total = prices.reduce((acc, curr) => acc + curr.priceUsd, 0);
  return total / prices.length;
};

/**
 * Formats a crypto amount for UI display
 */
export const formatCurrency = (amount: number, decimals: number = 8): string => {
  return amount.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: decimals,
  });
};

/**
 * Validates that a blockchain address meets common length requirements
 */
export const isValidAddress = (address: string): boolean => {
  const addressRegex = /^0x[a-fA-F0-9]{40}$/;
  return addressRegex.test(address);
};

/**
 * Sanitizes raw ticker symbols to uppercase
 */
export const sanitizeTicker = (ticker: string): string => {
  return ticker.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
};