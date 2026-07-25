export {};

import circleWalletsPkg from "@circle-fin/developer-controlled-wallets";
const { initiateDeveloperControlledWalletsClient } = circleWalletsPkg as any;

const client = initiateDeveloperControlledWalletsClient({
  apiKey: process.env.CIRCLE_API_KEY!,
  entitySecret: process.env.CIRCLE_ENTITY_SECRET!,
});

async function main() {
  const transactionId = process.env.TRANSACTION_ID;
  if (!transactionId) {
    throw new Error("TRANSACTION_ID is required in .env");
  }

  const response = await client.getTransaction({
    id: transactionId,
  });

  console.log(JSON.stringify(response.data, null, 2));
}

main().catch((err) => {
  console.error("GAGAL memeriksa transaksi.");
  console.error(err.response?.data ? JSON.stringify(err.response.data, null, 2) : err.message);
  process.exit(1);
});
