import { NextResponse } from "next/server";
import { contractsClient } from "@/server/circle";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const client = contractsClient();
    const response = await client.getContract({ id: body.contractId });
    return NextResponse.json({ ok: true, data: response.data });
  } catch (error: any) {
    return NextResponse.json({ ok: false, error: error?.message || "Unknown error" }, { status: 500 });
  }
}
