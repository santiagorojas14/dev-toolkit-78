import { ethers } from 'ethers';

/**
 * Converts human-readable token amount to BigInt
 */
export const toWei = (amount: string, decimals: number = 18): bigint => {
  return ethers.parseUnits(amount, decimals);
};

/**
 * Formats BigInt token amount back to string
 */
export const fromWei = (amount: bigint, decimals: number = 18): string => {
  return ethers.formatUnits(amount, decimals);
};

/**
 * Shortens wallet addresses for display
 */
export const truncateAddress = (address: string): string => {
  if (address.length <= 10) return address;
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

/**
 * Validates checksum of an ethereum address
 */
export const isValidAddress = (address: string): boolean => {
  return ethers.isAddress(address);
};

/**
 * Utility for delaying execution in async flows
 */
export const sleep = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

/**
 * Safely handles transaction gas estimation errors
 */
export const getGasLimit = async (provider: ethers.Provider, tx: any): Promise<bigint> => {
  const estimate = await provider.estimateGas(tx);
  return (estimate * 120n) / 100n; // Add 20% buffer
};