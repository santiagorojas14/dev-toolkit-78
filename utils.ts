/**
 * Represents a cryptographic transaction payload.
 */
export interface CryptoTransaction {
    id: string;
    sender: string;
    recipient: string;
    amount: bigint;
    fee: bigint;
    timestamp: number;
}

/**
 * Formats raw atomic token units into a human-readable decimal string.
 * 
 * @param atomicAmount - The raw amount in smallest denomination (e.g., satoshis, wei)
 * @param decimals - The token decimal precision (default: 18)
 * @returns The formatted decimal string representation
 */
export function formatTokenAmount(atomicAmount: bigint, decimals: number = 18): string {
    const divisor = 10n ** BigInt(decimals);
    const wholePart = atomicAmount / divisor;
    const fractionalPart = atomicAmount % divisor;
    
    if (fractionalPart === 0n) {
        return wholePart.toString();
    }
    
    const fractionalStr = fractionalPart.toString().padStart(decimals, '0');
    const trimmedFractional = fractionalStr.replace(/0+$/, '');
    
    return `${wholePart}.${trimmedFractional}`;
}

/**
 * Validates a standard hexadecimal crypto address format.
 * 
 * @param address - The address string to validate
 * @returns True if the address matches the expected 42-character hex format
 */
export function isValidHexAddress(address: string): boolean {
    const ethAddressRegex = /^0x[a-fA-F0-9]{40}$/;
    return ethAddressRegex.test(address);
}