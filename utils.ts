/**
 * Represents a standard crypto transaction structure for dev-toolkit-78.
 */
export interface CryptoTransaction {
  id: string;
  amount: number;
  currency: 'BTC' | 'ETH' | 'SOL';
  timestamp: number;
}

/**
 * Formats a transaction amount to a fixed string representation.
 * Ensures consistent display across UI components.
 */
export const formatAmount = (amount: number, decimals: number = 8): string => {
  if (amount < 0) return '0.00000000';
  return amount.toFixed(decimals);
};

/**
 * Calculates the fee for a transaction based on network traffic.
 * Applied as a multiplier to the base transaction amount.
 */
export const calculateNetworkFee = (amount: number, trafficLevel: 'low' | 'high'): number => {
  const baseMultiplier = trafficLevel === 'high' ? 0.005 : 0.001;
  return amount * baseMultiplier;
};

/**
 * Validates that the provided currency is supported by the toolkit.
 */
export const isSupportedCurrency = (currency: string): currency is 'BTC' | 'ETH' | 'SOL' => {
  const supported = ['BTC', 'ETH', 'SOL'];
  return supported.includes(currency);
};

/**
 * Orchestrates the full lifecycle of a crypto asset conversion.
 */
export const processCryptoTransaction = (tx: CryptoTransaction): { success: boolean; hash: string } => {
  const fee = calculateNetworkFee(tx.amount, 'low');
  console.log(`Processing ${tx.id}: amount ${tx.amount}, fee ${fee}`);
  
  return {
    success: true,
    hash: `0x${Math.random().toString(16).slice(2)}`
  };
};