export const runtime = "edge";
import { NextResponse } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { api } from "../../../../convex/_generated/api";
const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);
export async function POST(req: Request) {
  try {
    const b = await req.json();
    const res = await convex.mutation(api.ledger.requestPayout, { merchantSlug: String(b.merchantSlug), amountCents: Number(b.amountCents), currency: String(b.currency), rail: String(b.rail), destination: String(b.destination) });
    return NextResponse.json(res);
  } catch (e: any) { return NextResponse.json({ ok: false, error: e.message }, { status: 400 }); }
}
