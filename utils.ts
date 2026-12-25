export interface CachedPrice {
    price: number;
    timestamp: number;
}

export class PriceCache {
    private cache = new Map<string, CachedPrice>();
    private ttlMs: number;

    constructor(ttlSeconds: number = 60) {
        this.ttlMs = ttlSeconds * 1000;
    }

    public get(token: string): number | null {
        const entry = this.cache.get(token);
        if (!entry) return null;

        if (Date.now() - entry.timestamp > this.ttlMs) {
            this.cache.delete(token);
            return null;
        }

        return entry.price;
    }

    public set(token: string, price: number): void {
        this.cache.set(token, {
            price,
            timestamp: Date.now()
        });
    }

    public clearStaleEntries(): void {
        const now = Date.now();
        for (const [token, entry] of this.cache.entries()) {
            if (now - entry.timestamp > this.ttlMs) {
                this.cache.delete(token);
            }
        }
    }
}

export function batchProcessTransactions<T>(items: T[], batchSize: number = 100): T[][] {
    const batches: T[][] = [];
    for (let i = 0; i < items.length; i += batchSize) {
        batches.push(items.slice(i, i + batchSize));
    }
    return batches;
}