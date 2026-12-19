interface CryptoPrice {
  symbol: string;
  price: number;
  timestamp: number;
}

/**
 * Formats raw API response into a standardized object
 * Handles string-to-number parsing for precision
 */
export const formatPriceData = (data: any): CryptoPrice => {
  if (!data || typeof data !== 'object') {
    throw new Error('Invalid crypto data format');
  }

  return {
    symbol: String(data.s || data.symbol).toUpperCase(),
    price: parseFloat(data.p || data.price),
    timestamp: data.t || Date.now(),
  };
};

/**
 * Calculates percentage change between two price points
 * Returns null if the initial price is zero to avoid Infinity
 */
export const calculateChange = (initial: number, current: number): number | null => {
  if (initial === 0) return null;
  return ((current - initial) / initial) * 100;
};

/**
 * Sanitizes ticker symbols for consistent matching
 */
export const normalizeSymbol = (symbol: string): string => {
  return symbol.trim().replace('/', '').toUpperCase();
};