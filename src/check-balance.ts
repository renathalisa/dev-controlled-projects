export {};

import circleWalletsPkg from "@circle-fin/developer-controlled-wallets";
const { initiateDeveloperControlledWalletsClient } = circleWalletsPkg as any;

const client = initiateDeveloperControlledWalletsClient({
  apiKey: process.env.CIRCLE_API_KEY!,
  entitySecret: process.env.CIRCLE_ENTITY_SECRET!,
});

async function main() {
  const walletId = process.env.WALLET_ID;
  if (!walletId) {
    throw new Error("WALLET_ID is required in .env");
  }

  const response = await client.getWallet({
    id: walletId,
  });

  const wallet = response.data?.wallet;
  if (!wallet) {
    throw new Error("Wallet not found");
  }

  console.log(JSON.stringify({
    id: wallet.id,
    address: wallet.address,
    blockchain: wallet.blockchain,
    accountType: (wallet as any).accountType,
    state: wallet.state,
    createDate: wallet.createDate,
    updateDate: wallet.updateDate,
  }, null, 2));
}

main().catch((err) => {
  console.error("GAGAL memeriksa balance.");
  console.error(err.response?.data ? JSON.stringify(err.response.data, null, 2) : err.message);
  process.exit(1);
});
