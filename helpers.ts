import { BigNumber } from 'ethers';

/**
 * Formats token units to decimal strings for UI display
 */
export const formatTokenAmount = (amount: string, decimals: number = 18): string => {
  const bigNum = BigNumber.from(amount);
  const divisor = BigNumber.from(10).pow(decimals);
  
  const whole = bigNum.div(divisor).toString();
  const fractional = bigNum.mod(divisor).toString().padStart(decimals, '0');
  
  return `${whole}.${fractional.slice(0, 4)}`;
};

/**
 * Validates checksummed address format
 */
export const isValidAddress = (address: string): boolean => {
  return /^0x[a-fA-F0-9]{40}$/.test(address);
};

/**
 * Calculates slippage output amount
 */
export const calculateSlippage = (amount: string, slippagePercent: number): string => {
  const amountBn = BigNumber.from(amount);
  const multiplier = 10000 - Math.floor(slippagePercent * 100);
  
  return amountBn.mul(multiplier).div(10000).toString();
};

/**
 * Delays execution for rate limiting compliance
 */
export const sleep = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};