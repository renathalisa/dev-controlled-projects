# Arc Builder Submission — Developer-Controlled Wallet on Arc Testnet

This repository contains a clean, end-to-end TypeScript integration of **Circle Developer-Controlled Wallets (W3S)** and **Circle Smart Contract Platform** on the **Arc testnet**. It demonstrates wallet creation, contract deployment, and USDC transfer using the official Circle SDKs.

---

## Overview

The project builds a minimal but complete onchain workflow:

1. Create a Circle wallet set and an EOA wallet on `ARC-TESTNET`
2. Deploy an ERC-20 token contract via Circle Smart Contract Platform
3. Send a USDC transfer from the developer-controlled wallet
4. Inspect wallet, transaction, and contract state via SDK clients

All scripts live under `src/`, run with `tsx`, and were verified end-to-end against live Circle APIs.

---

## Tech Stack

- **Language:** TypeScript
- **Runtime:** Node.js
- **Circle SDKs:**
  - `@circle-fin/developer-controlled-wallets`
  - `@circle-fin/smart-contract-platform`
- **Network:** Arc testnet

---

## Project Structure

```text
.
├── package.json
├── package-lock.json
├── tsconfig.json
├── .env
└── src/
    ├── create-wallet.ts
    ├── prepare-wallet.ts
    ├── deploy-erc20.ts
    ├── send-usdc.ts
    ├── check-balance.ts
    ├── check-transaction.ts
    └── get-contract.ts
```

---

## Scripts

| Script | Purpose |
| --- | --- |
| `src/create-wallet.ts` | Create a wallet set and EOA wallet on Arc testnet |
| `src/prepare-wallet.ts` | Validate required wallet environment variables |
| `src/deploy-erc20.ts` | Deploy an ERC-20 token contract via Circle Smart Contract Platform |
| `src/send-usdc.ts` | Send a USDC transfer from the developer-controlled wallet |
| `src/check-balance.ts` | Inspect wallet metadata and state |
| `src/check-transaction.ts` | Inspect transaction status and details |
| `src/get-contract.ts` | Inspect deployed contract info and ABI metadata |

---

## Prerequisites

- Node.js 18+
- A Circle developer account with API access
- `.env` configured with Circle credentials and target addresses

---

## Environment Variables

Create `.env` in the project root:

| Variable | Description |
| --- | --- |
| `CIRCLE_API_KEY` | Circle API key |
| `CIRCLE_ENTITY_SECRET` | Circle entity secret |
| `WALLET_ID` | Wallet ID from wallet creation |
| `WALLET_ADDRESS` | Wallet address from wallet creation |
| `USDC_TOKEN_ID` | Circle token ID for USDC on Arc testnet |
| `DESTINATION_ADDRESS` | Recipient address for USDC transfer |
| `AMOUNT_USDC` | Transfer amount in decimal string |
| `TRANSACTION_ID` | Transaction ID for status lookups |
| `CONTRACT_ID` | Contract ID for contract info lookups |

---

## Install

```bash
npm install --include=dev
```

## Verify TypeScript

```bash
node node_modules/.bin/tsc --noEmit
```

## Run

```bash
npx tsx --env-file=.env src/create-wallet.ts
npx tsx --env-file=.env src/deploy-erc20.ts
npx tsx --env-file=.env src/send-usdc.ts
npx tsx --env-file=.env src/check-balance.ts
npx tsx --env-file=.env src/check-transaction.ts
npx tsx --env-file=.env src/get-contract.ts
```

---

## Verified End-to-End Results

### Wallet Creation

- **Wallet Set ID:** `0680832a-8996-5bab-9125-4c4ee0647256`
- **Wallet ID:** `75e6065e-ce1a-5d4c-9446-ff8208c891ba`
- **Wallet Address:** `0x27554817b8d6d0e478fe193251d154cf96e1825b`
- **Blockchain:** `ARC-TESTNET`
- **Account Type:** `EOA`
- **State:** `LIVE`

### ERC-20 Deployment

- **Contract ID:** `019f99b4-0f49-7466-81dc-275b129345e6`
- **Contract Address:** `0x1b8a151e64bc07de0acf967a0cb17ee16c3c8e2d`
- **Transaction ID:** `e701eb11-324c-517e-9061-aada7a9cb52e`
- **State:** `COMPLETE`
- **Operation:** `CONTRACT_EXECUTION`
- **Block Height:** `53602105`

### USDC Transfer

- **Transaction ID:** `c57059ca-2bde-597a-b015-2ca33459505d`
- **Token ID:** `ef87c8c3-85de-598a-af50-c5135eecfa74`
- **Amount:** `0.01`
- **State:** `COMPLETE`
- **Operation:** `TRANSFER`
- **Source Address:** `0x27554817b8d6d0e478fe193251d154cf96e1825b`
- **Destination Address:** `0x27554817b8d6d0e478fe193251d154cf96e1825b`
- **Tx Hash:** `0x59d69e157d65b63b1ddcfe980f78f7907144d652865ce40792f71a2e82718f74`

---

## Architecture Notes

- All scripts initialize the Circle SDK client using the documented factory function:
  `initiateDeveloperControlledWalletsClient` and `initiateSmartContractPlatformClient`
- Wallet creation uses the W3S `createWalletSet` + `createWallets` flow
- Contract deployment uses Circle Smart Contract Platform `deployContractTemplate`
- USDC transfer uses `createTransaction` with `TokenIdInput` to target a specific token
- Wallet and contract state are read back through the same SDK clients to keep the demo self-contained

---

## Submission Readiness

- ✅ TypeScript verification passes with `node node_modules/.bin/tsc --noEmit`
- ✅ Circle W3S SDK integration verified with live Arc testnet execution
- ✅ Wallet creation, ERC-20 deployment, and USDC transfer completed
- ✅ Transaction and contract state verified through SDK read paths
- ✅ Project structure organized under `src/` with reproducible scripts

---

## Security Notes

- `.env` is excluded from submission packaging
- Circle credentials are loaded only at runtime via `--env-file=.env`
- Wallet IDs, transaction IDs, and contract IDs above are from testnet execution

---

## Author

- **Discord:** renathalisa
- **X:** rena_thalisa
- **Telegram:** renathalisa
