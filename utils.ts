export interface TokenPriceRecord {
  symbol: string;
  priceUsd: number;
  timestamp: number;
}

export interface NormalizedPriceData {
  baseSymbol: string;
  averagePrice: number;
  sourcesCount: number;
  lastUpdated: string;
}

export function normalizeTokenPrices(
  records: TokenPriceRecord[],
  targetSymbol: string
): NormalizedPriceData | null {
  const filtered = records.filter(
    (r) => r.symbol.toUpperCase() === targetSymbol.toUpperCase()
  );

  if (filtered.length === 0) {
    return null;
  }

  const totalPrice = filtered.reduce((acc, curr) => acc + curr.priceUsd, 0);
  const averagePrice = totalPrice / filtered.length;
  const latestTimestamp = Math.max(...filtered.map((r) => r.timestamp));

  return {
    baseSymbol: targetSymbol.toUpperCase(),
    averagePrice: Number(averagePrice.toFixed(6)),
    sourcesCount: filtered.length,
    lastUpdated: new Date(latestTimestamp).toISOString(),
  };
}

export function calculateImpermanentLoss(
  initialPriceRatio: number,
  currentPriceRatio: number
): number {
  const priceRatioDelta = Math.sqrt(currentPriceRatio / initialPriceRatio);
  const il = (2 * priceRatioDelta) / (1 + currentPriceRatio / initialPriceRatio) - 1;
  return Number(il.toFixed(4));
}
