interface Transaction {
  id: string;
  amount: number;
  recipient: string;
  timestamp: number;
}

/**
 * Fetches pending crypto transactions from the network node
 */
export const fetchPendingTransactions = async (nodeUrl: string): Promise<Transaction[]> => {
  const response = await fetch(`${nodeUrl}/mempool`);
  if (!response.ok) {
    throw new Error(`failed to fetch mempool: ${response.statusText}`);
  }
  return await response.json();
};

/**
 * Broadcasts a signed transaction to the blockchain
 */
export const broadcastTransaction = async (nodeUrl: string, tx: Transaction): Promise<string> => {
  const response = await fetch(`${nodeUrl}/broadcast`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(tx),
  });

  if (!response.ok) {
    throw new Error('broadcast failed');
  }

  const result: { hash: string } = await response.json();
  return result.hash;
};

/**
 * Calculates the network fee based on congestion factor
 */
export const calculateNetworkFee = (amount: number, factor: number): number => {
  const minFee = 0.0001;
  return Math.max(amount * factor, minFee);
};