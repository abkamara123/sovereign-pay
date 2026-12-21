import { NextResponse } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { api } from "../../../../convex/_generated/api";
export const runtime = "edge";
const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);
export async function GET() {
  try {
    const data = await convex.query(api.backoffice.getAdminOverview, {});
    return NextResponse.json({ ok: true, ...data });
  } catch (e: any) { return NextResponse.json({ ok: false, error: e.message }, { status: 400 }); }
}
export async function POST(req: Request) {
  try {
    const b = await req.json();
    if (b.action === "buy_addon") return NextResponse.json(await convex.mutation(api.backoffice.purchaseAddon, { merchantSlug: b.merchantSlug, addonId: b.addonId, addonName: b.addonName, priceUsdCents: Number(b.priceUsdCents), category: b.category }));
    if (b.action === "save_rail") return NextResponse.json(await convex.mutation(api.backoffice.saveRailCredential, { rail: b.rail, mode: b.mode || "live", publicKey: b.publicKey, secretKey: b.secretKey }));
    if (b.action === "migrate_domain") return NextResponse.json(await convex.mutation(api.backoffice.migrateDomainFromHercules, { domain: b.domain, merchantSlug: b.merchantSlug }));
    return NextResponse.json({ ok: false, error: "Unknown action" }, { status: 400 });
  } catch (e: any) { return NextResponse.json({ ok: false, error: e.message }, { status: 400 }); }
}
