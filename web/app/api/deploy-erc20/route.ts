import { NextResponse } from "next/server";
import { contractsClient } from "@/server/circle";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const client = contractsClient();
    const response = await client.deployContractTemplate({
      id: "a1b74add-23e0-4712-88d1-6b3009e85a86",
      blockchain: "ARC-TESTNET",
      name: "MyTokenContract",
      walletId: body.walletId,
      templateParameters: { name: "MyToken", symbol: "MTK", defaultAdmin: body.walletAddress, primarySaleRecipient: body.walletAddress },
      fee: { type: "level", config: { feeLevel: "MEDIUM" } },
    });

    return NextResponse.json({ ok: true, data: response.data });
  } catch (error: any) {
    return NextResponse.json({ ok: false, error: error?.message || "Unknown error" }, { status: 500 });
  }
}
