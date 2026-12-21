import { NextResponse } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { api } from "../../../../convex/_generated/api";
export const runtime = "edge";
const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);
export async function POST(req: Request) {
  try {
    const b = await req.json();
    const res = await convex.mutation(api.merchants.subscribePlan, { merchantSlug: String(b.merchantSlug), plan: String(b.plan || "growth") });
    return NextResponse.json(res);
  } catch (e: any) { return NextResponse.json({ ok: false, error: e.message }, { status: 400 }); }
}
