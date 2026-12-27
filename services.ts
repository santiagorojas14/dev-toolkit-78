import { Connection, PublicKey } from '@solana/web3.js';

interface CryptoAccount {
  address: PublicKey;
  balance: number;
}

export class WalletService {
  private connection: Connection;

  constructor(endpoint: string) {
    this.connection = new Connection(endpoint, 'confirmed');
  }

  /**
   * Fetches the lamport balance for a given public key
   */
  public async getBalance(pubkey: string): Promise<number> {
    try {
      const publicKey = new PublicKey(pubkey);
      return await this.connection.getBalance(publicKey);
    } catch (error) {
      console.error('Failed to retrieve wallet balance:', error);
      throw new Error('Invalid wallet address provided');
    }
  }

  /**
   * Formats raw balance into standard SOL units
   */
  public formatBalance(lamports: number): number {
    return lamports / 1e9;
  }

  /**
   * Health check for the blockchain connection
   */
  public async isConnected(): Promise<boolean> {
    try {
      const version = await this.connection.getVersion();
      return !!version;
    } catch {
      return false;
    }
  }
}