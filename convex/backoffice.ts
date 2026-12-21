import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const purchaseAddon = mutation({
  args: { merchantSlug: v.string(), addonId: v.string(), addonName: v.string(), priceUsdCents: v.number(), category: v.string() },
  handler: async (ctx, a) => {
    const now = Date.now();
    const id = await ctx.db.insert("merchantAddons", { merchantSlug: a.merchantSlug, addonId: a.addonId, addonName: a.addonName, priceUsdCents: a.priceUsdCents, category: a.category, status: "active", createdAt: now });
    let rev = await ctx.db.query("ledgerAccounts").withIndex("by_merchant_currency", (q: any) => q.eq("merchantId", undefined).eq("currency", "USD")).filter((q: any) => q.eq(q.field("accountCode"), "ADDON_FEATURE_REVENUE")).first();
    if (!rev) { const rid = await ctx.db.insert("ledgerAccounts", { merchantId: undefined, accountCode: "ADDON_FEATURE_REVENUE", currency: "USD", balanceCents: 0, updatedAt: now }); rev = await ctx.db.get(rid); }
    await ctx.db.patch(rev!._id, { balanceCents: rev!.balanceCents + a.priceUsdCents, updatedAt: now });
    return { ok: true, id, addonName: a.addonName, billedUsdCents: a.priceUsdCents };
  },
});

export const saveRailCredential = mutation({
  args: { rail: v.string(), mode: v.string(), publicKey: v.string(), secretKey: v.string() },
  handler: async (ctx, a) => {
    const now = Date.now(), masked = a.secretKey.slice(0, 8) + "••••••••" + a.secretKey.slice(-4);
    const existing = await ctx.db.query("railCredentials").withIndex("by_rail", (q: any) => q.eq("rail", a.rail)).first();
    if (existing) { await ctx.db.patch(existing._id, { mode: a.mode, publicKey: a.publicKey, secretKeyMasked: masked, status: "connected_live", updatedAt: now }); return { ok: true, rail: a.rail, status: "updated" }; }
    await ctx.db.insert("railCredentials", { rail: a.rail, mode: a.mode, publicKey: a.publicKey, secretKeyMasked: masked, status: "connected_live", updatedAt: now });
    return { ok: true, rail: a.rail, status: "connected_live" };
  },
});

export const migrateDomainFromHercules = mutation({
  args: { domain: v.string(), merchantSlug: v.string() },
  handler: async (ctx, a) => {
    const now = Date.now();
    await ctx.db.insert("migratedDomains", { domain: a.domain, sourceHost: "Hercules.ai", targetCloudflareWorker: "sovereign-pay.abkinvestment1.workers.dev", merchantSlug: a.merchantSlug, status: "cutover_ready", createdAt: now });
    return { ok: true, domain: a.domain, dnsTarget: "sovereign-pay.abkinvestment1.workers.dev", merchantSlug: a.merchantSlug };
  },
});

export const getAdminOverview = query({
  handler: async (ctx) => {
    const merchants = await ctx.db.query("merchants").order("desc").take(100);
    const addons = await ctx.db.query("merchantAddons").order("desc").take(100);
    const rails = await ctx.db.query("railCredentials").collect();
    const domains = await ctx.db.query("migratedDomains").order("desc").take(200);
    return { merchants, addons, rails, domains };
  },
});
