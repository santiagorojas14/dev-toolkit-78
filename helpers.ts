import { BigNumber } from 'ethers';

/**
 * Formats a blockchain balance with human-readable precision
 */
export const formatCryptoBalance = (balance: string | number, decimals: number = 18): string => {
  const bn = BigNumber.from(balance);
  const divisor = BigNumber.from(10).pow(decimals);
  return (bn.div(divisor).toNumber() / 1).toString();
};

/**
 * Normalizes addresses for consistent dictionary keys
 */
export const normalizeAddress = (address: string): string => {
  return address.toLowerCase().trim();
};

/**
 * Safely parses transaction input strings for decimals
 */
export const parseSafeUnits = (amount: string, decimals: number = 18): BigNumber => {
  try {
    const parts = amount.split('.');
    const whole = parts[0] || '0';
    const fraction = (parts[1] || '').padEnd(decimals, '0').slice(0, decimals);
    return BigNumber.from(whole).mul(BigNumber.from(10).pow(decimals)).add(BigNumber.from(fraction));
  } catch (error) {
    return BigNumber.from(0);
  }
};

/**
 * Utility for calculating percentage changes in crypto assets
 */
export const calculatePercentageChange = (oldVal: number, newVal: number): number => {
  if (oldVal === 0) return 0;
  return ((newVal - oldVal) / oldVal) * 100;
};