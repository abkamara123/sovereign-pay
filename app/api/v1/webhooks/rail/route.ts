import { NextResponse } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { api } from "../../../../../convex/_generated/api";
export const runtime = "edge";
const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);
export async function POST(req: Request) {
  try {
    const b = await req.json();
    const provider = String(b.provider || "sovereign_rail");
    const sessionId = b.sessionId || b.metadata?.sessionId || b.data?.metadata?.sessionId;
    const railRef = provider.toUpperCase() + "_" + String(b.id || b.tx_ref || b.reference || Date.now());
    if (!sessionId) return NextResponse.json({ ok: false, error: "Missing sessionId in webhook payload" }, { status: 400 });
    const res = await convex.mutation(api.ledger.settleSession, { sessionId, externalRailRef: railRef });
    return NextResponse.json({ ok: true, provider, settledRef: railRef, ...res });
  } catch (e: any) { return NextResponse.json({ ok: false, error: e.message }, { status: 400 }); }
}
