import { ethers } from 'ethers';

/**
 * Formats a crypto amount to a readable string
 */
export const formatUnits = (value: string | bigint, decimals: number = 18): string => {
  return ethers.formatUnits(value, decimals);
};

/**
 * Normalizes address to lowercase for consistency
 */
export const normalizeAddress = (address: string): string => {
  if (!ethers.isAddress(address)) {
    throw new Error(`Invalid address format: ${address}`);
  }
  return address.toLowerCase();
};

/**
 * Calculates token value in base units
 */
export const parseToBigInt = (amount: string, decimals: number = 18): bigint => {
  return ethers.parseUnits(amount, decimals);
};

/**
 * Validates transaction hash format
 */
export const isValidTxHash = (hash: string): boolean => {
  return /^0x([A-Fa-f0-9]{64})$/.test(hash);
};

/**
 * Sleep utility for rate-limited crypto APIs
 */
export const delay = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};