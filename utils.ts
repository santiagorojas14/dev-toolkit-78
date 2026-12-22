import { ethers } from 'ethers';

export interface TokenAmount {
  raw: bigint;
  formatted: string;
}

export function parseTokenAmount(amount: string, decimals: number = 18): TokenAmount {
  const raw = ethers.parseUnits(amount, decimals);
  return {
    raw,
    formatted: ethers.formatUnits(raw, decimals)
  };
}

export function formatAddress(address: string): string {
  if (!ethers.isAddress(address)) {
    throw new Error('Invalid EVM address provided');
  }
  return ethers.getAddress(address);
}

export function calculateGasFee(gasLimit: bigint, gasPrice: bigint): string {
  const totalFee = gasLimit * gasPrice;
  return ethers.formatEther(totalFee);
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
