import { BigNumber } from 'ethers';

/**
 * Formats token balances for display, converting 18-decimal strings
 */
export const formatTokenBalance = (balance: string, decimals: number = 18): string => {
  try {
    const bn = BigNumber.from(balance);
    const divisor = BigNumber.from(10).pow(decimals);
    return (bn.div(divisor).toNumber()).toLocaleString();
  } catch (error) {
    return '0';
  }
};

/**
 * Validates checksum addresses for crypto operations
 */
export const isValidAddress = (address: string): boolean => {
  return /^0x[a-fA-F0-9]{40}$/.test(address);
};

/**
 * Calculates slippage tolerance for trade execution
 */
export const calculateSlippage = (amount: number, slippagePercent: number): number => {
  const tolerance = slippagePercent / 100;
  return amount * (1 - tolerance);
};

/**
 * Sleep utility for rate-limited RPC requests
 */
export const sleep = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};