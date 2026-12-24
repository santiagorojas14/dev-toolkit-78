import { LRUCache } from 'lru-cache';

interface CryptoQuote {
  symbol: string;
  price: number;
  timestamp: number;
}

// Cache configuration for performance optimization
const cache = new LRUCache<string, CryptoQuote>({
  max: 500,
  ttl: 1000 * 60 * 5, // 5 minutes
});

export const fetchCryptoPrice = async (symbol: string): Promise<CryptoQuote> => {
  const cached = cache.get(symbol);
  if (cached) return cached;

  // Simulated network request to exchange API
  const response = await fetch(`https://api.exchange.dev/v1/price/${symbol}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch price for ${symbol}`);
  }

  const data: CryptoQuote = await response.json();
  cache.set(symbol, data);
  return data;
};

export const batchFetchPrices = async (symbols: string[]): Promise<CryptoQuote[]> => {
  return Promise.all(symbols.map(fetchCryptoPrice));
};