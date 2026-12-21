import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
async function getOrCreateAcct(ctx: any, merchantId: any, accountCode: string, currency: string) {
  const found = await ctx.db.query("ledgerAccounts").withIndex("by_merchant_currency", (q: any) => q.eq("merchantId", merchantId).eq("currency", currency)).filter((q: any) => q.eq(q.field("accountCode"), accountCode)).first();
  if (found) return found;
  const id = await ctx.db.insert("ledgerAccounts", { merchantId, accountCode, currency, balanceCents: 0, updatedAt: Date.now() });
  return await ctx.db.get(id);
}
export const settleSession = mutation({
  args: { sessionId: v.id("checkoutSessions"), externalRailRef: v.string() },
  handler: async (ctx, args) => {
    const s = await ctx.db.get(args.sessionId);
    if (!s || s.status === "settled") return { ok: false };
    const now = Date.now(), cur = s.currency.toUpperCase();
    const clearing = await getOrCreateAcct(ctx, undefined, "RAIL_CLEARING", cur);
    const merchant = await getOrCreateAcct(ctx, s.merchantId, "MERCHANT_AVAILABLE", cur);
    const revenue = await getOrCreateAcct(ctx, undefined, "PLATFORM_FEE_REVENUE", cur);
    await ctx.db.insert("journalEntries", { sessionId: s._id, merchantId: s.merchantId, debitAccountId: clearing._id, creditAccountId: merchant._id, amountCents: s.netMerchantCents, currency: cur, entryType: "payment_capture", description: "Settled via " + s.selectedRail, createdAt: now });
    if (s.platformFeeCents > 0) await ctx.db.insert("journalEntries", { sessionId: s._id, merchantId: s.merchantId, debitAccountId: clearing._id, creditAccountId: revenue._id, amountCents: s.platformFeeCents, currency: cur, entryType: "platform_fee", description: "Sovereign fee", createdAt: now });
    await ctx.db.patch(clearing._id, { balanceCents: clearing.balanceCents + s.amountCents, updatedAt: now });
    await ctx.db.patch(merchant._id, { balanceCents: merchant.balanceCents + s.netMerchantCents, updatedAt: now });
    await ctx.db.patch(revenue._id, { balanceCents: revenue.balanceCents + s.platformFeeCents, updatedAt: now });
    await ctx.db.patch(s._id, { status: "settled", externalRailRef: args.externalRailRef, settledAt: now });
    return { ok: true, feeEarnedCents: s.platformFeeCents };
  },
});
export const getTreasury = query({ args: {}, handler: async (ctx) => ({ accounts: await ctx.db.query("ledgerAccounts").collect(), sessions: await ctx.db.query("checkoutSessions").order("desc").take(20) }) });

export const requestPayout = mutation({
  args: { merchantSlug: v.string(), amountCents: v.number(), currency: v.string(), rail: v.string(), destination: v.string() },
  handler: async (ctx, a) => {
    const now = Date.now(), cur = a.currency.toUpperCase();
    const m = await ctx.db.query("merchants").withIndex("by_slug", (q: any) => q.eq("slug", a.merchantSlug)).first();
    if (!m) throw new Error("Merchant not found");
    const acct = await getOrCreateAcct(ctx, m._id, "MERCHANT_AVAILABLE", cur);
    if (acct.balanceCents < a.amountCents) throw new Error("Insufficient balance in " + cur);
    const outAcct = await getOrCreateAcct(ctx, undefined, "PAYOUT_SETTLEMENT_OUTFLOW", cur);
    await ctx.db.insert("journalEntries", { merchantId: m._id, debitAccountId: acct._id, creditAccountId: outAcct._id, amountCents: a.amountCents, currency: cur, entryType: "merchant_payout", description: "Payout via " + a.rail + " -> " + a.destination, createdAt: now });
    await ctx.db.patch(acct._id, { balanceCents: acct.balanceCents - a.amountCents, updatedAt: now });
    await ctx.db.patch(outAcct._id, { balanceCents: outAcct.balanceCents + a.amountCents, updatedAt: now });
    const payoutId = await ctx.db.insert("payouts", { merchantSlug: a.merchantSlug, amountCents: a.amountCents, currency: cur, rail: a.rail, destination: a.destination, status: "completed", createdAt: now });
    return { ok: true, payoutId, remainingBalanceCents: acct.balanceCents - a.amountCents };
  },
});
