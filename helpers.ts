/**
 * Common utilities for processing blockchain data and formatting
 * display values for crypto-related user interfaces.
 */

export type TruncateOptions = {
  startChars?: number;
  endChars?: number;
};

/**
 * Shortens a hexadecimal wallet address for UI display.
 * Example: 0x1234...abcd
 */
export const truncateAddress = (
  address: string,
  options: TruncateOptions = { startChars: 6, endChars: 4 }
): string => {
  const { startChars = 6, endChars = 4 } = options;
  if (!address || address.length <= (startChars + endChars)) {
    return address;
  }
  return `${address.slice(0, startChars)}...${address.slice(-endChars)}`;
};

/**
 * Converts raw amounts (usually in Wei) to human-readable strings.
 * Uses BigInt to handle large blockchain integers safely.
 */
export const formatCryptoValue = (
  value: string | bigint,
  decimals: number = 18,
  displayDecimals: number = 4
): string => {
  const balance = typeof value === 'string' ? BigInt(value) : value;
  const divisor = BigInt(10 ** decimals);

  const integerPart = balance / divisor;
  const fractionalPart = balance % divisor;

  // Pad fractional part with leading zeros based on token decimals
  let fractionStr = fractionalPart.toString().padStart(decimals, '0');

  // Trim to desired display decimals and remove trailing zeros
  fractionStr = fractionStr.substring(0, displayDecimals).replace(/0+$/, '');

  return fractionStr.length > 0 ? `${integerPart}.${fractionStr}` : integerPart.toString();
};

/**
 * Validates if a string is a valid EVM-style hexadecimal address.
 */
export const isValidAddress = (address: string): boolean => {
  return /^0x[a-fA-F0-9]{40}$/.test(address);
};