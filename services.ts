import { BigNumber } from 'ethers';

interface TokenData {
  symbol: string;
  decimals: number;
  rawAmount: string;
}

/**
 * Normalizes raw crypto amounts to human-readable decimals
 */
export const formatTokenBalance = (data: TokenData): string => {
  try {
    const divisor = BigNumber.from(10).pow(data.decimals);
    const balance = BigNumber.from(data.rawAmount);
    
    // Using division by divisor to scale down
    const formatted = balance.div(divisor).toString();
    return `${formatted} ${data.symbol}`;
  } catch (error) {
    console.error('Failed to parse token balance:', error);
    return `0 ${data.symbol}`;
  }
};

/**
 * Sanitizes address strings for log/UI safety
 */
export const truncateAddress = (address: string): string => {
  if (address.length < 10) return address;
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

/**
 * Calculates percentage change between two price points
 */
export const calculatePriceDelta = (oldPrice: number, newPrice: number): number => {
  if (oldPrice === 0) return 0;
  return ((newPrice - oldPrice) / oldPrice) * 100;
};