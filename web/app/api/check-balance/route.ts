import { NextResponse } from "next/server";
import { walletsClient } from "@/server/circle";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const client = walletsClient();
    const response = await client.getWallet({ id: body.walletId });
    const wallet = response.data?.wallet;
    if (!wallet) return NextResponse.json({ ok: false, error: "Wallet not found" }, { status: 404 });

    return NextResponse.json({ ok: true, data: { id: wallet.id, address: wallet.address, blockchain: wallet.blockchain, accountType: wallet.accountType, state: wallet.state, createDate: wallet.createDate, updateDate: wallet.updateDate } });
  } catch (error: any) {
    return NextResponse.json({ ok: false, error: error?.message || "Unknown error" }, { status: 500 });
  }
}
