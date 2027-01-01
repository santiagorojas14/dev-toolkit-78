import { ethers } from 'ethers';

export interface TransactionMetrics {
  hash: string;
  gasPrice: bigint;
  status: 'pending' | 'confirmed';
}

/**
 * Fetches blockchain transaction details and extracts metrics
 */
export const getTransactionData = async (provider: ethers.Provider, txHash: string): Promise<TransactionMetrics> => {
  const tx = await provider.getTransaction(txHash);
  if (!tx) {
    throw new Error('Transaction not found');
  }

  const receipt = await provider.getTransactionReceipt(txHash);
  return {
    hash: tx.hash,
    gasPrice: tx.gasPrice,
    status: receipt?.status === 1 ? 'confirmed' : 'pending',
  };
};

/**
 * Batch retrieval logic for network efficiency
 */
export const fetchBatchMetrics = async (provider: ethers.Provider, hashes: string[]): Promise<TransactionMetrics[]> => {
  const results = await Promise.allSettled(hashes.map((hash) => getTransactionData(provider, hash)));
  
  return results
    .filter((res): res is PromiseFulfilledResult<TransactionMetrics> => res.status === 'fulfilled')
    .map((res) => res.value);
};