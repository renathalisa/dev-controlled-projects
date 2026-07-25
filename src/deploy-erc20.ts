export {};

import circleWalletsPkg from "@circle-fin/developer-controlled-wallets";
const { initiateDeveloperControlledWalletsClient } = circleWalletsPkg as any;
import { initiateSmartContractPlatformClient } from "@circle-fin/smart-contract-platform";

const walletsClient = initiateDeveloperControlledWalletsClient({
  apiKey: process.env.CIRCLE_API_KEY!,
  entitySecret: process.env.CIRCLE_ENTITY_SECRET!,
});

const contractsClient = initiateSmartContractPlatformClient({
  apiKey: process.env.CIRCLE_API_KEY!,
  entitySecret: process.env.CIRCLE_ENTITY_SECRET!,
});

async function main() {
  if (!process.env.WALLET_ID || !process.env.WALLET_ADDRESS) {
    throw new Error("WALLET_ID and WALLET_ADDRESS are required in .env");
  }

  console.log("Mendeploy ERC-20...");
  const response = await contractsClient.deployContractTemplate({
    id: "a1b74add-23e0-4712-88d1-6b3009e85a86",
    blockchain: "ARC-TESTNET",
    name: "MyTokenContract",
    walletId: process.env.WALLET_ID,
    templateParameters: {
      name: "MyToken",
      symbol: "MTK",
      defaultAdmin: process.env.WALLET_ADDRESS,
      primarySaleRecipient: process.env.WALLET_ADDRESS,
    },
    fee: {
      type: "level",
      config: {
        feeLevel: "MEDIUM",
      },
    },
  });

  console.log(JSON.stringify(response.data, null, 2));
}

main().catch((err) => {
  console.error("GAGAL deploy ERC-20.");
  console.error(err.response?.data ? JSON.stringify(err.response.data, null, 2) : err.message);
  process.exit(1);
});
