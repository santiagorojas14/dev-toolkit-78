import { ChainError } from './types';

interface TradeParams {
  pair: string;
  amount: number;
}

export const executeCryptoTrade = async (params: TradeParams): Promise<string> => {
  try {
    if (params.amount <= 0) {
      throw new Error('invalid trade amount');
    }

    const response = await fetch('/api/trade', {
      method: 'POST',
      body: JSON.stringify(params),
    });

    if (!response.ok) {
      throw new ChainError(`rpc request failed: ${response.status}`, response.status);
    }

    const data = await response.json();
    return data.txHash;
  } catch (err) {
    if (err instanceof ChainError) {
      console.error(`network error ${err.code}: ${err.message}`);
      throw err;
    }
    
    console.error('unhandled trade failure:', err);
    throw new Error('transaction propagation failed');
  }
};

export const validateWalletAddress = (address: string): boolean => {
  const hexRegex = /^0x[a-fA-F0-9]{40}$/;
  if (!address || !hexRegex.test(address)) {
    return false;
  }
  return true;
};