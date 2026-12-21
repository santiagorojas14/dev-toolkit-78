import { ethers } from 'ethers';

/**
 * Formats a crypto balance for UI display
 */
export const formatBalance = (balance: string, decimals: number = 18): string => {
  return ethers.formatUnits(balance, decimals);
};

/**
 * Validates standard Ethereum address format
 */
export const isValidAddress = (address: string): boolean => {
  return ethers.isAddress(address);
};

/**
 * Calculates slippage adjusted amount for swaps
 */
export const calculateSlippage = (amount: bigint, slippageBps: number): bigint => {
  const BPS_DENOMINATOR = 10000n;
  const adjustment = (amount * BigInt(slippageBps)) / BPS_DENOMINATOR;
  return amount - adjustment;
};

/**
 * Utility to sleep for async rate limiting
 */
export const sleep = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

/**
 * Gas estimation helper with safety buffer
 */
export const estimateGasWithBuffer = (gasLimit: bigint, bufferPercent: number = 20): bigint => {
  return (gasLimit * BigInt(100 + bufferPercent)) / 100n;
};