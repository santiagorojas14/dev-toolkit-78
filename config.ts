import { readFileSync } from 'fs';

interface CryptoConfig {
  rpcUrl: string;
  chainId: number;
  timeout: number;
}

const DEFAULT_CONFIG: CryptoConfig = {
  rpcUrl: 'https://mainnet.infura.io/v3/default',
  chainId: 1,
  timeout: 5000
};

/**
 * Merges user config with defaults for safe runtime access
 */
export function loadConfig(path?: string): CryptoConfig {
  try {
    if (!path) return DEFAULT_CONFIG;
    
    const fileContent = readFileSync(path, 'utf-8');
    const parsed: Partial<CryptoConfig> = JSON.parse(fileContent);
    
    return {
      ...DEFAULT_CONFIG,
      ...parsed
    };
  } catch (error) {
    console.warn('Config load failed, falling back to defaults');
    return DEFAULT_CONFIG;
  }
}

export const activeConfig = loadConfig(process.env.CONFIG_PATH);