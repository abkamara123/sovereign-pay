import { NextResponse } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { api } from "../../../../../convex/_generated/api";
export const runtime = "edge";
const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);
export async function POST(req: Request) {
  try {
    const b = await req.json();
    const names: string[] = Array.isArray(b.apps) && b.apps.length ? b.apps : Array.from({ length: Number(b.count || 10) }, (_, i) => `Sovereign-App-${String(i + 1).padStart(3, "0")}`);
    const results: any[] = [];
    for (const name of names.slice(0, 50)) {
      const r = await convex.mutation(api.merchants.onboardMerchant, { businessName: String(name), country: String(b.country || "SL"), storePlatform: "Sovereign-200-Portfolio", defaultCurrency: String(b.currency || "USD"), isInternal: true });
      results.push(r);
    }
    return NextResponse.json({ ok: true, onboardedCount: results.length, keys: results });
  } catch (e: any) { return NextResponse.json({ ok: false, error: e.message }, { status: 400 }); }
}
