import { BigNumber } from 'ethers';

/**
 * formats a wei string to a human-readable decimal string
 * @param value wei amount as string
 * @param decimals token precision
 */
export const formatUnits = (value: string, decimals: number = 18): string => {
  const bn = BigNumber.from(value);
  const divisor = BigNumber.from(10).pow(decimals);
  const quotient = bn.div(divisor).toString();
  const remainder = bn.mod(divisor).toString().padStart(decimals, '0');
  return `${quotient}.${remainder.replace(/0+$/, '') || '0'}`;
};

/**
 * calculates gas cost estimation from limit and price
 */
export const calculateGasCost = (limit: string, price: string): string => {
  return BigNumber.from(limit).mul(BigNumber.from(price)).toString();
};

/**
 * sleeps for a specific duration in milliseconds
 */
export const sleep = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

/**
 * validates ethereum address structure
 */
export const isValidAddress = (address: string): boolean => {
  return /^0x[a-fA-F0-9]{40}$/.test(address);
};