# dev-toolkit-78

A high-performance TypeScript utility suite for decentralized application developers, focused on streamlining blockchain interactions and cryptographic data processing. This toolkit simplifies complex EVM-compatible network integration by providing standardized, type-safe interfaces for common web3 workflows.

## Features

*   **Gas Estimation Engine:** Real-time optimization algorithms to calculate and suggest dynamic gas fees for multi-chain transaction execution.
*   **ABI Type-Gen:** Automated TypeScript interface generator that converts raw JSON ABIs into fully typed interaction hooks.
*   **Encrypted Storage Layer:** Secure, local-first storage implementation for managing non-custodial keystores and sensitive wallet configurations.
*   **Unified Provider Wrapper:** An abstraction layer supporting Ethers.js and Viem, ensuring consistent state management across different library providers.

## Installation

Ensure you have [Node.js](https://nodejs.org/) installed, then install the toolkit via npm:

```bash
npm install dev-toolkit-78
# or
yarn add dev-toolkit-78
```

## Basic Usage

The toolkit is designed to be plug-and-play. Initialize the provider wrapper to start executing contract interactions immediately:

```typescript
import { ContractToolkit } from 'dev-toolkit-78';

const toolkit = new ContractToolkit({
  rpcUrl: 'https://eth-mainnet.public.blastapi.io',
  chainId: 1
});

async function getBalance(address: string) {
  const balance = await toolkit.balanceOf(address);
  console.log(`Balance: ${balance.formatted} ETH`);
}
```

## License

![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)

Distributed under the MIT License. See `LICENSE` for more information.