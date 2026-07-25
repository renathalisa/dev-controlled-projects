export {};

import circleWalletsPkg from "@circle-fin/developer-controlled-wallets";
const { initiateDeveloperControlledWalletsClient } = circleWalletsPkg as any;

const client = initiateDeveloperControlledWalletsClient({
  apiKey: process.env.CIRCLE_API_KEY!,
  entitySecret: process.env.CIRCLE_ENTITY_SECRET!,
});

async function main() {
  if (!process.env.WALLET_ID) {
    throw new Error("WALLET_ID is required in .env");
  }
  if (!process.env.DESTINATION_ADDRESS) {
    throw new Error("DESTINATION_ADDRESS is required in .env");
  }
  if (!process.env.USDC_TOKEN_ID) {
    throw new Error("USDC_TOKEN_ID is required in .env");
  }
  const amount = process.env.AMOUNT_USDC ?? "0.01";

  console.log("Mengirim USDC...");
  const response = await client.createTransaction({
    walletId: process.env.WALLET_ID,
    tokenId: process.env.USDC_TOKEN_ID,
    amount: [amount],
    destinationAddress: process.env.DESTINATION_ADDRESS,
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
  console.error("GAGAL mengirim USDC.");
  console.error(err.response?.data ? JSON.stringify(err.response.data, null, 2) : err.message);
  process.exit(1);
});
