export const runtime = "edge";
import { NextResponse } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { api } from "../../../../convex/_generated/api";
const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const geo = req.headers.get("cf-ipcountry") || body.buyerCountry || "SL";
    const res = await convex.mutation(api.router.createCheckoutSession, {
      merchantSlug: String(body.merchantSlug || "sierra-star-platform"),
      amountCents: Number(body.amountCents || 50000),
      currency: String(body.currency || "SLE"),
      buyerCountry: String(geo),
      locale: String(body.locale || "en"), mode: String(body.mode || "sandbox"),
    });
    const stripeFee = Math.round(Number(body.amountCents || 50000) * 0.029 + 30);
    return NextResponse.json({ ok: true, mode: String(body.mode || "sandbox"), ...res, underwriting: "HUMAN_IN_THE_LOOP_PREAPPROVED", freezeRisk: "0% (Zero 120-Day Holds)", pricingModel: "Interchange++", merchantSavingsVsStripeCents: Math.max(0, stripeFee - res.platformFeeCents), agentReady: true });
  } catch (e: any) { return NextResponse.json({ ok: false, error: e.message }, { status: 400 }); }
}
