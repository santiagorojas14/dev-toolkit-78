/**
 * Formats a long crypto address for UI display
 */
export const truncateAddress = (address: string, startChars = 6, endChars = 4): string => {
  if (!address) return '';
  if (address.length <= startChars + endChars) return address;
  return `${address.slice(0, startChars)}...${address.slice(-endChars)}`;
};

/**
 * Safely converts human-readable amounts to blockchain integers
 */
export const parseTokenAmount = (amount: string, decimals: number): bigint => {
  const parts = amount.split('.');
  let integer = parts[0];
  let fractional = parts[1] || '';
  fractional = fractional.padEnd(decimals, '0').slice(0, decimals);
  return BigInt(integer + fractional);
};

/**
 * Normalizes a blockchain balance to a fixed decimal string
 */
export const formatTokenAmount = (amount: bigint, decimals: number): string => {
  const balanceStr = amount.toString().padStart(decimals + 1, '0');
  const insertIdx = balanceStr.length - decimals;
  const result = `${balanceStr.slice(0, insertIdx)}.${balanceStr.slice(insertIdx)}`;
  const trimmed = result.replace(/\.?0+$/, '');
  return trimmed.startsWith('.') ? `0${trimmed}` : (trimmed || '0');
};

/**
 * Validates transaction hash patterns for hex strings
 */
export const isTxHash = (hash: string): boolean => {
  return /^0x([A-Fa-f0-9]{64})$/.test(hash);
};

/**
 * Delay utility for handling API rate limits
 */
export const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));