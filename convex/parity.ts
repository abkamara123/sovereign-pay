import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const createProduct = mutation({
  args: { merchantSlug: v.string(), name: v.string(), priceCents: v.number(), currency: v.string() },
  handler: async (ctx, a) => {
    const id = await ctx.db.insert("products", { merchantSlug: a.merchantSlug, name: a.name, priceCents: a.priceCents, currency: a.currency.toUpperCase(), active: true, createdAt: Date.now() });
    return { ok: true, id };
  },
});

export const createCustomer = mutation({
  args: { merchantSlug: v.string(), name: v.string(), email: v.string(), country: v.string() },
  handler: async (ctx, a) => {
    const id = await ctx.db.insert("customers", { merchantSlug: a.merchantSlug, name: a.name, email: a.email, country: a.country.toUpperCase(), totalSpentCents: 0, createdAt: Date.now() });
    return { ok: true, id };
  },
});

export const createInvoice = mutation({
  args: { merchantSlug: v.string(), customerEmail: v.string(), amountCents: v.number(), currency: v.string(), dueDate: v.string() },
  handler: async (ctx, a) => {
    const now = Date.now();
    const id = await ctx.db.insert("invoices", { merchantSlug: a.merchantSlug, customerEmail: a.customerEmail, amountCents: a.amountCents, currency: a.currency.toUpperCase(), dueDate: a.dueDate, status: "sent", createdAt: now });
    return { ok: true, id };
  },
});

export const refundPayment = mutation({
  args: { sessionId: v.id("checkoutSessions"), reason: v.string() },
  handler: async (ctx, a) => {
    const now = Date.now(), s = await ctx.db.get(a.sessionId);
    if (!s) throw new Error("Session not found");
    if (s.status === "refunded") throw new Error("Already refunded");
    const m = await ctx.db.get(s.merchantId);
    await ctx.db.patch(s._id, { status: "refunded" });
    const acct = await ctx.db.query("ledgerAccounts").withIndex("by_merchant_currency", (q: any) => q.eq("merchantId", s.merchantId).eq("currency", s.currency)).first();
    if (acct && acct.balanceCents >= s.netMerchantCents) { await ctx.db.patch(acct._id, { balanceCents: acct.balanceCents - s.netMerchantCents, updatedAt: now }); }
    await ctx.db.insert("refunds", { sessionId: String(s._id), merchantSlug: m?.slug || "merchant", amountCents: s.amountCents, currency: s.currency, reason: a.reason, createdAt: now });
    return { ok: true, refundedCents: s.amountCents, currency: s.currency };
  },
});

export const getMerchantWorkspace = query({
  args: { merchantSlug: v.string() },
  handler: async (ctx, a) => {
    const products = await ctx.db.query("products").withIndex("by_slug", (q: any) => q.eq("merchantSlug", a.merchantSlug)).order("desc").take(50);
    const customers = await ctx.db.query("customers").withIndex("by_slug", (q: any) => q.eq("merchantSlug", a.merchantSlug)).order("desc").take(50);
    const invoices = await ctx.db.query("invoices").withIndex("by_slug", (q: any) => q.eq("merchantSlug", a.merchantSlug)).order("desc").take(50);
    const refunds = await ctx.db.query("refunds").withIndex("by_slug", (q: any) => q.eq("merchantSlug", a.merchantSlug)).order("desc").take(50);
    const sessions = await ctx.db.query("checkoutSessions").order("desc").take(40);
    const keys = await ctx.db.query("apiKeys").withIndex("by_slug", (q: any) => q.eq("merchantSlug", a.merchantSlug)).collect();
    return { products, customers, invoices, refunds, sessions, keys };
  },
});
