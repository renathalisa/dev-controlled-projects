import { NextResponse } from "next/server";
import { walletsClient } from "@/server/circle";

export async function POST() {
  try {
    const client = walletsClient();
    const walletSetResponse = await client.createWalletSet({ name: "Arc Builder Wallet Set" });
    const walletSet = walletSetResponse.data?.walletSet;
    if (!walletSet?.id) return NextResponse.json({ ok: false, error: "Wallet set creation failed" }, { status: 400 });

    const walletResponse = await client.createWallets({ walletSetId: walletSet.id, blockchains: ["ARC-TESTNET"], count: 1, accountType: "EOA" });
    const wallet = walletResponse.data?.wallets?.[0];
    if (!wallet) return NextResponse.json({ ok: false, error: "Wallet creation failed" }, { status: 400 });

    return NextResponse.json({ ok: true, data: { walletSetId: walletSet.id, walletId: wallet.id, address: wallet.address, blockchain: wallet.blockchain, accountType: wallet.accountType, state: wallet.state } });
  } catch (error: any) {
    return NextResponse.json({ ok: false, error: error?.message || "Unknown error" }, { status: 500 });
  }
}
