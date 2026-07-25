import circleWalletsPkg from "@circle-fin/developer-controlled-wallets";
const { initiateDeveloperControlledWalletsClient } = circleWalletsPkg as any;

const client = initiateDeveloperControlledWalletsClient({
  apiKey: process.env.CIRCLE_API_KEY!,
  entitySecret: process.env.CIRCLE_ENTITY_SECRET!,
});

async function main() {
  console.log("Membuat Wallet Set...");

  const walletSetResponse = await client.createWalletSet({
    name: "Arc Builder Wallet Set",
  });

  const walletSet = walletSetResponse.data?.walletSet;
  if (!walletSet?.id) {
    throw new Error("Wallet set creation failed");
  }

  console.log("Membuat Wallet...");
  const walletResponse = await client.createWallets({
    walletSetId: walletSet.id,
    blockchains: ["ARC-TESTNET"],
    count: 1,
    accountType: "EOA",
  });

  const wallet = walletResponse.data?.wallets[0];
  if (!wallet) {
    throw new Error("Wallet creation failed");
  }

  console.log("SUKSES!");
  console.log("Wallet Set ID   :", walletSet.id);
  console.log("Wallet ID       :", wallet.id);
  console.log("Wallet Address  :", wallet.address);
  console.log("Blockchain      :", wallet.blockchain);
  console.log("Account Type    :", wallet.accountType);
  console.log("State           :", wallet.state);
}

main().catch((err) => {
  console.error("GAGAL. Detail error:");
  console.error(err.response?.data ? JSON.stringify(err.response.data, null, 2) : err.message);
  process.exit(1);
});
