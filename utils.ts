import { BigNumber } from 'ethers';

/**
 * Formats token amounts for display in UI
 * Scales based on defined token decimals
 */
export const formatUnits = (value: string | BigNumber, decimals: number = 18): string => {
  const bn = BigNumber.from(value);
  const divisor = BigNumber.from(10).pow(decimals);
  return (bn.div(divisor)).toString();
};

/**
 * Sanitizes crypto wallet addresses
 * Ensures consistent lowercase checksum format
 */
export const sanitizeAddress = (address: string): string => {
  if (!/^0x[a-fA-F0-9]{40}$/.test(address)) {
    throw new Error('Invalid wallet address format');
  }
  return address.toLowerCase();
};

/**
 * Calculates percentage slippage between two amounts
 */
export const calculateSlippage = (expected: string, actual: string): number => {
  const exp = parseFloat(expected);
  const act = parseFloat(actual);
  return ((exp - act) / exp) * 100;
};

/**
 * Sleep utility for rate limiting requests
 */
export const delay = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};