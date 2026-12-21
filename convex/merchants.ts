import { mutation } from "./_generated/server";
import { v } from "convex/values";
export const onboardMerchant = mutation({
  args: { businessName: v.string(), country: v.string(), storePlatform: v.string(), defaultCurrency: v.string() },
  handler: async (ctx, a) => {
    const now = Date.now();
    const slug = a.businessName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + "-" + String(now).slice(-4);
    const mId = await ctx.db.insert("merchants", { clerkUserId: "self_serve_" + now, businessName: a.businessName, slug, isInternalPlatform: false, tier: "growth", customFeeBps: 215, fixedFeeCents: 25, defaultCurrency: a.defaultCurrency.toUpperCase(), kybStatus: "preapproved_zero_freeze", createdAt: now });
    const pk = "pk_live_sov_" + Math.random().toString(36).slice(2, 14);
    const sk = "sk_live_sov_" + Math.random().toString(36).slice(2, 18);
    await ctx.db.insert("apiKeys", { merchantId: mId, merchantSlug: slug, publishableKey: pk, secretKeyHash: sk, storePlatform: a.storePlatform, country: a.country.toUpperCase(), createdAt: now });
    return { ok: true, merchantId: mId, merchantSlug: slug, publishableKey: pk, secretKey: sk, kybStatus: "PREAPPROVED • ZERO 120-DAY FREEZES • NO US EIN REQUIRED" };
  },
});
