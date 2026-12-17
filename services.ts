import { ethers } from 'ethers';

interface ChainConfig {
  rpcUrl: string;
  chainId: number;
}

export class CryptoService {
  private provider: ethers.JsonRpcProvider;

  constructor(config: ChainConfig) {
    this.provider = new ethers.JsonRpcProvider(config.rpcUrl);
  }

  public async getBalance(address: string): Promise<string> {
    try {
      const balance = await this.provider.getBalance(address);
      return ethers.formatEther(balance);
    } catch (error) {
      console.error('Balance retrieval failed:', error);
      return '0.0';
    }
  }

  public async getBlockNumber(): Promise<number> {
    return await this.provider.getBlockNumber();
  }
}

export const createService = (rpc: string, chainId: number): CryptoService => {
  return new CryptoService({ rpcUrl: rpc, chainId });
};