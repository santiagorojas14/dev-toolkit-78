import { BigNumber } from 'ethers';

/**
 * Formats wei amounts for UI display
 */
export const formatCryptoValue = (value: string | bigint, decimals: number = 18): string => {
  const bn = BigNumber.from(value);
  const divisor = BigNumber.from(10).pow(decimals);
  return (bn.div(divisor)).toString() + '.' + (bn.mod(divisor)).toString().padStart(decimals, '0').slice(0, 4);
};

/**
 * Validates standard EVM address format
 */
export const isValidAddress = (address: string): boolean => {
  return /^0x[a-fA-F0-9]{40}$/.test(address);
};

/**
 * Calculates percentage slippage between quote and execution
 */
export const calculateSlippage = (expected: string, actual: string): number => {
  const exp = parseFloat(expected);
  const act = parseFloat(actual);
  if (exp === 0) return 0;
  return ((exp - act) / exp) * 100;
};

/**
 * Truncates address for dashboard display
 */
export const shortenAddress = (address: string): string => {
  if (!isValidAddress(address)) return 'Invalid';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

/**
 * Sleep utility for rate-limited RPC calls
 */
export const delay = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};