import { mutation } from "./_generated/server";
import { v } from "convex/values";

const PLANS: Record<string, { usdCents: number; bps: number }> = { starter: { usdCents: 0, bps: 215 }, growth: { usdCents: 7900, bps: 175 }, scale: { usdCents: 24900, bps: 145 } };

export const onboardMerchant = mutation({
  args: { businessName: v.string(), country: v.string(), storePlatform: v.string(), defaultCurrency: v.string(), isInternal: v.optional(v.boolean()) },
  handler: async (ctx, a) => {
    const now = Date.now();
    const slug = a.businessName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + "-" + Math.random().toString(36).slice(2, 6);
    const mId = await ctx.db.insert("merchants", { clerkUserId: (a.isInternal ? "internal_" : "merchant_") + now, businessName: a.businessName, slug, isInternalPlatform: Boolean(a.isInternal), tier: a.isInternal ? "scale" : "growth", customFeeBps: a.isInternal ? 145 : 215, fixedFeeCents: 25, defaultCurrency: a.defaultCurrency.toUpperCase(), kybStatus: "preapproved_zero_freeze", createdAt: now });
    const pk = "pk_live_sov_" + Math.random().toString(36).slice(2, 14);
    const sk = "sk_live_sov_" + Math.random().toString(36).slice(2, 18);
    await ctx.db.insert("apiKeys", { merchantId: mId, merchantSlug: slug, publishableKey: pk, secretKeyHash: sk, storePlatform: a.storePlatform, country: a.country.toUpperCase(), createdAt: now });
    return { ok: true, merchantId: mId, merchantSlug: slug, publishableKey: pk, secretKey: sk, kybStatus: "PREAPPROVED • ZERO 120-DAY FREEZES • NO US EIN REQUIRED" };
  },
});

export const subscribePlan = mutation({
  args: { merchantSlug: v.string(), plan: v.string() },
  handler: async (ctx, a) => {
    const now = Date.now(), p = PLANS[a.plan.toLowerCase()] || PLANS.growth;
    const m = await ctx.db.query("merchants").withIndex("by_slug", (q: any) => q.eq("slug", a.merchantSlug)).first();
    if (!m) throw new Error("Merchant slug not found");
    await ctx.db.patch(m._id, { tier: a.plan.toLowerCase(), customFeeBps: p.bps });
    await ctx.db.insert("subscriptions", { merchantSlug: a.merchantSlug, plan: a.plan.toLowerCase(), monthlyUsdCents: p.usdCents, feeBps: p.bps, status: "active", createdAt: now });
    if (p.usdCents > 0) {
      let rev = await ctx.db.query("ledgerAccounts").withIndex("by_merchant_currency", (q: any) => q.eq("merchantId", undefined).eq("currency", "USD")).filter((q: any) => q.eq(q.field("accountCode"), "SAAS_SUBSCRIPTION_REVENUE")).first();
      if (!rev) { const id = await ctx.db.insert("ledgerAccounts", { merchantId: undefined, accountCode: "SAAS_SUBSCRIPTION_REVENUE", currency: "USD", balanceCents: 0, updatedAt: now }); rev = await ctx.db.get(id); }
      await ctx.db.patch(rev!._id, { balanceCents: rev!.balanceCents + p.usdCents, updatedAt: now });
    }
    return { ok: true, merchantSlug: a.merchantSlug, plan: a.plan.toLowerCase(), newFeeBps: p.bps, billedUsdCents: p.usdCents };
  },
});
