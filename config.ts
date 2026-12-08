export interface CacheConfig {
  ttl: number;
  maxSize: number;
}

/**
 * optimized configuration for crypto data retrieval
 * utilizes lru caching strategy to reduce rpc calls
 */
export const CACHE_DEFAULTS: CacheConfig = {
  ttl: 60000,
  maxSize: 1000,
};

export const RPC_ENDPOINTS = [
  'https://mainnet.infura.io/v3/default',
  'https://cloudflare-eth.com',
];

export const getOptimalConfig = (latencyThreshold: number): CacheConfig => {
  // aggressive caching for high-latency environments
  if (latencyThreshold > 500) {
    return {
      ttl: 30000,
      maxSize: 500,
    };
  }

  return CACHE_DEFAULTS;
};
