import { mutation } from "./_generated/server";
import { v } from "convex/values";
const RATES: Record<string, number> = { USD: 1, USDC: 1, EUR: 0.92, GBP: 0.79, AED: 3.67, CNY: 7.24, BRL: 5.75, EGP: 49.5, NGN: 1580, KES: 129, ZAR: 18.1, SLE: 22.6 };
export const swapCurrency = mutation({
  args: { merchantSlug: v.string(), fromCurrency: v.string(), toCurrency: v.string(), amountCents: v.number() },
  handler: async (ctx, a) => {
    const now = Date.now(), from = a.fromCurrency.toUpperCase(), to = a.toCurrency.toUpperCase();
    const m = await ctx.db.query("merchants").withIndex("by_slug", (q: any) => q.eq("slug", a.merchantSlug)).first();
    if (!m) throw new Error("Merchant not found");
    const src = await ctx.db.query("ledgerAccounts").withIndex("by_merchant_currency", (q: any) => q.eq("merchantId", m._id).eq("currency", from)).first();
    if (!src || src.balanceCents < a.amountCents) throw new Error("Insufficient " + from + " balance");
    const usdVal = a.amountCents / (RATES[from] || 1);
    const outCents = Math.round(usdVal * (RATES[to] || 1) * 0.9875);
    let dst = await ctx.db.query("ledgerAccounts").withIndex("by_merchant_currency", (q: any) => q.eq("merchantId", m._id).eq("currency", to)).first();
    if (!dst) { const id = await ctx.db.insert("ledgerAccounts", { merchantId: m._id, accountCode: "MERCHANT_AVAILABLE", currency: to, balanceCents: 0, updatedAt: now }); dst = await ctx.db.get(id); }
    await ctx.db.patch(src._id, { balanceCents: src.balanceCents - a.amountCents, updatedAt: now });
    await ctx.db.patch(dst!._id, { balanceCents: dst!.balanceCents + outCents, updatedAt: now });
    return { ok: true, from, to, debitedCents: a.amountCents, creditedCents: outCents, fxSpreadBps: 125 };
  },
});
