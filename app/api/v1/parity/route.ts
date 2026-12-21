import { NextResponse } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { api } from "../../../../convex/_generated/api";
export const runtime = "edge";
const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const slug = searchParams.get("slug") || "sierra-star-restaurant";
  const data = await convex.query(api.parity.getMerchantWorkspace, { merchantSlug: slug });
  return NextResponse.json({ ok: true, ...data });
}
export async function POST(req: Request) {
  try {
    const b = await req.json();
    if (b.action === "product") return NextResponse.json(await convex.mutation(api.parity.createProduct, { merchantSlug: b.merchantSlug, name: b.name, priceCents: Number(b.priceCents), currency: b.currency }));
    if (b.action === "customer") return NextResponse.json(await convex.mutation(api.parity.createCustomer, { merchantSlug: b.merchantSlug, name: b.name, email: b.email, country: b.country }));
    if (b.action === "invoice") return NextResponse.json(await convex.mutation(api.parity.createInvoice, { merchantSlug: b.merchantSlug, customerEmail: b.customerEmail, amountCents: Number(b.amountCents), currency: b.currency, dueDate: b.dueDate }));
    if (b.action === "refund") return NextResponse.json(await convex.mutation(api.parity.refundPayment, { sessionId: b.sessionId, reason: b.reason || "Customer requested refund" }));
    return NextResponse.json({ ok: false, error: "Invalid action" }, { status: 400 });
  } catch (e: any) { return NextResponse.json({ ok: false, error: e.message }, { status: 400 }); }
}
