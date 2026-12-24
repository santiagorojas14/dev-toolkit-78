/**
 * Formats a raw crypto amount based on token decimals.
 * @param rawAmount - The raw string representation of the balance.
 * @param decimals - The number of decimals the token uses (default 18).
 * @returns The formatted human-readable string representation.
 */
export function formatUnits(rawAmount: string, decimals: number = 18): string {
    const balance = BigInt(rawAmount);
    const divisor = BigInt(10) ** BigInt(decimals);
    
    const integerPart = balance / divisor;
    const fractionalPart = balance % divisor;
    
    if (fractionalPart === 0n) {
        return integerPart.toString();
    }
    
    const fractionalStr = fractionalPart.toString().padStart(decimals, '0');
    const trimmedFractional = fractionalStr.replace(/0+$/, '');
    
    return `${integerPart}.${trimmedFractional}`;
}

/**
 * Validates a standard Ethereum hexadecimal address format.
 * @param address - The string to validate.
 * @returns True if the string is a valid 42-character hex address.
 */
export function isValidEthAddress(address: string): boolean {
    const ethAddressRegex = /^0x[a-fA-F0-9]{40}$/;
    return ethAddressRegex.test(address);
}

/**
 * Calculates slippage adjusted minimum output amount.
 * @param amountOut - Expected output amount as a string.
 * @param slippagePercent - Tolerable slippage percentage (e.g., 0.5 for 0.5%).
 * @returns The minimum acceptable output amount as a bigint.
 */
export function calculateMinimumOutput(amountOut: string, slippagePercent: number): bigint {
    const expected = BigInt(amountOut);
    const basisPoints = BigInt(Math.floor(slippagePercent * 100));
    
    const minOutput = expected * (10000n - basisPoints) / 10000n;
    return minOutput;
}
