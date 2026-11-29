export interface PriceData {
  symbol: string;
  price: number;
  timestamp: number;
}

/**
 * Normalizes raw api response to standard interface
 * Handles string-to-number conversion and rounding
 */
export const formatCryptoPrice = (data: any, precision: number = 8): PriceData => {
  if (!data || typeof data.price !== 'string') {
    throw new Error('Invalid crypto data format received');
  }

  return {
    symbol: String(data.symbol).toUpperCase(),
    price: parseFloat(parseFloat(data.price).toFixed(precision)),
    timestamp: data.ts || Date.now(),
  };
};

/**
 * Calculates percentage change between two prices
 */
export const getPercentageChange = (oldPrice: number, newPrice: number): number => {
  if (oldPrice === 0) return 0;
  return ((newPrice - oldPrice) / oldPrice) * 100;
};

/**
 * Sanitizes market pair strings (e.g., 'BTC-USD' to 'BTCUSD')
 */
export const sanitizeMarketPair = (pair: string): string => {
  return pair.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
};

/**
 * Formats currency values for display in UI
 */
export const formatCurrency = (amount: number, locale: string = 'en-US'): string => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
};