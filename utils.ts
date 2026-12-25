export interface CryptoTransaction {
    id: string;
    sender: string;
    recipient: string;
    amount: number;
    fee: number;
    timestamp: number;
}

export interface WalletBalance {
    address: string;
    asset: string;
    free: number;
    locked: number;
}

export function calculateTotalVolume(transactions: CryptoTransaction[]): number {
    return transactions.reduce((total, tx) => total + tx.amount + tx.fee, 0);
}

export function formatSatoshisToBtc(satoshis: number): string {
    if (satoshis < 0) {
        throw new Error('Satoshis cannot be negative');
    }
    const btc = satoshis / 100000000;
    return btc.toFixed(8);
}

export function aggregatePortfolioValue(balances: WalletBalance[], prices: Record<string, number>): number {
    return balances.reduce((portfolioTotal, balance) => {
        const pricePerUnit = prices[balance.asset] || 0;
        const totalAssetAmount = balance.free + balance.locked;
        return portfolioTotal + (totalAssetAmount * pricePerUnit);
    }, 0);
}

export function maskWalletAddress(address: string, visibleChars: number = 4): string {
    if (address.length <= visibleChars * 2) {
        return address;
    }
    const start = address.slice(0, visibleChars);
    const end = address.slice(-visibleChars);
    return `${start}...${end}`;
}