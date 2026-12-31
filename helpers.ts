/**
 * Utility functions for crypto-related data processing
 * Part of dev-toolkit-78
 */

export interface AssetPrice {
  symbol: string;
  price: number;
  timestamp: number;
}

/**
 * Formats a raw crypto amount to a human-readable string
 */
export const formatCurrency = (amount: number, decimals: number = 8): string => {
  if (isNaN(amount)) return '0.00';
  return amount.toFixed(decimals).replace(/\.?0+$/, '');
};

/**
 * Calculates percentage change between two price points
 */
export const calculatePercentageChange = (current: number, previous: number): number => {
  if (previous === 0) return 0;
  return ((current - previous) / previous) * 100;
};

/**
 * Sanitizes crypto symbol inputs to uppercase format
 */
export const normalizeSymbol = (symbol: string): string => {
  return symbol.trim().toUpperCase();
};

/**
 * Validates if the provided data satisfies AssetPrice interface
 */
export const isValidAsset = (data: any): data is AssetPrice => {
  return (
    typeof data.symbol === 'string' &&
    typeof data.price === 'number' &&
    typeof data.timestamp === 'number'
  );
};