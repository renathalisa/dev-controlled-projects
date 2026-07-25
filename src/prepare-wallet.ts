export {};

import circleWalletsPkg from "@circle-fin/developer-controlled-wallets";
const { initiateDeveloperControlledWalletsClient } = circleWalletsPkg as any;

const client = initiateDeveloperControlledWalletsClient({
  apiKey: process.env.CIRCLE_API_KEY!,
  entitySecret: process.env.CIRCLE_ENTITY_SECRET!,
});

async function main() {
  const walletId = process.env.WALLET_ID;
  const address = process.env.WALLET_ADDRESS;
  if (!walletId || !address) {
    throw new Error("WALLET_ID and WALLET_ADDRESS are required in .env");
  }

  console.log("Konfigurasi wallet siap:");
  console.log(JSON.stringify({ walletId, address }, null, 2));
}

main().catch((err) => {
  console.error("GAGAL.");
  console.error(err.message || err);
  process.exit(1);
});
