export interface PriceData {
  symbol: string;
  price: number;
  timestamp: number;
}

/**
 * Normalizes raw websocket price updates
 * Ensures numeric precision and integrity
 */
export const formatPriceUpdate = (raw: any): PriceData => {
  if (!raw || typeof raw.p !== 'string' || !raw.s) {
    throw new Error('Invalid crypto market data structure');
  }

  return {
    symbol: String(raw.s).toUpperCase(),
    price: parseFloat(raw.p),
    timestamp: Date.now(),
  };
};

/**
 * Calculates percentage change between two values
 * Used for tracking volatile asset movements
 */
export const calculateChange = (current: number, previous: number): number => {
  if (previous === 0) return 0;
  return ((current - previous) / previous) * 100;
};

/**
 * Sanitizes crypto pair strings (e.g. BTCUSDT)
 */
export const sanitizeSymbol = (symbol: string): string => {
  return symbol.replace(/[^A-Z0-9]/g, '').toUpperCase();
};