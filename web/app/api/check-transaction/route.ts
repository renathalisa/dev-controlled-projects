import { NextResponse } from "next/server";
import { walletsClient } from "@/server/circle";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const client = walletsClient();
    const response = await client.getTransaction({ id: body.transactionId });
    return NextResponse.json({ ok: true, data: response.data });
  } catch (error: any) {
    return NextResponse.json({ ok: false, error: error?.message || "Unknown error" }, { status: 500 });
  }
}
