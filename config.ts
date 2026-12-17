/**
 * Dev Toolkit 78 - Configuration Management
 * Centralized environment settings for crypto network operations.
 */

export type NetworkEnv = 'mainnet' | 'testnet' | 'devnet';

export interface AppConfig {
  network: NetworkEnv;
  rpcUrl: string;
  apiKey: string;
  gasPriceMultiplier: number;
  timeoutMs: number;
}

/**
 * Safely retrieves environment variables with default fallback
 */
const getEnvVar = (key: string, fallback: string): string => {
  if (typeof process !== 'undefined' && process.env[key]) {
    return process.env[key] as string;
  }
  return fallback;
};

const SUPPORTED_NETWORKS: Record<NetworkEnv, string> = {
  mainnet: 'https://api.mainnet-beta.solana.com',
  testnet: 'https://api.testnet.solana.com',
  devnet: 'https://api.devnet.solana.com',
};

const env = getEnvVar('NODE_ENV', 'devnet') as NetworkEnv;

/**
 * Consolidated application configuration object
 */
export const config: AppConfig = {
  network: env,
  rpcUrl: getEnvVar('RPC_URL', SUPPORTED_NETWORKS[env] || SUPPORTED_NETWORKS.devnet),
  apiKey: getEnvVar('PROJECT_API_KEY', 'default_secret'),
  gasPriceMultiplier: parseFloat(getEnvVar('GAS_MULTIPLIER', '1.1')),
  timeoutMs: parseInt(getEnvVar('NETWORK_TIMEOUT', '30000'), 10),
};

/**
 * Validation helper for runtime integrity checks
 */
export const validateAppEnvironment = (): boolean => {
  const hasRpc = config.rpcUrl.length > 0;
  const hasKey = config.apiKey !== 'default_secret';
  return hasRpc && hasKey;
};