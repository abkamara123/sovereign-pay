import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
export default defineSchema({
  merchants: defineTable({ clerkUserId: v.string(), businessName: v.string(), slug: v.string(), isInternalPlatform: v.boolean(), tier: v.string(), customFeeBps: v.number(), fixedFeeCents: v.number(), defaultCurrency: v.string(), kybStatus: v.string(), createdAt: v.number() }).index("by_slug", ["slug"]),
  ledgerAccounts: defineTable({ merchantId: v.optional(v.id("merchants")), accountCode: v.string(), currency: v.string(), balanceCents: v.number(), updatedAt: v.number() }).index("by_merchant_currency", ["merchantId", "currency"]),
  checkoutSessions: defineTable({ merchantId: v.id("merchants"), amountCents: v.number(), currency: v.string(), buyerCountry: v.string(), selectedRail: v.string(), locale: v.string(), platformFeeCents: v.number(), netMerchantCents: v.number(), externalRailRef: v.optional(v.string()), status: v.string(), createdAt: v.number(), settledAt: v.optional(v.number()) }).index("by_merchant", ["merchantId"]),
  journalEntries: defineTable({ sessionId: v.optional(v.id("checkoutSessions")), merchantId: v.optional(v.id("merchants")), debitAccountId: v.id("ledgerAccounts"), creditAccountId: v.id("ledgerAccounts"), amountCents: v.number(), currency: v.string(), entryType: v.string(), description: v.string(), createdAt: v.number() }).index("by_session", ["sessionId"]),
  payouts: defineTable({ merchantSlug: v.string(), amountCents: v.number(), currency: v.string(), rail: v.string(), destination: v.string(), status: v.string(), createdAt: v.number() }).index("by_slug", ["merchantSlug"]),
  apiKeys: defineTable({ merchantId: v.id("merchants"), merchantSlug: v.string(), publishableKey: v.string(), secretKeyHash: v.string(), storePlatform: v.string(), country: v.string(), createdAt: v.number() }).index("by_slug", ["merchantSlug"]),
  subscriptions: defineTable({ merchantSlug: v.string(), plan: v.string(), monthlyUsdCents: v.number(), feeBps: v.number(), status: v.string(), createdAt: v.number() }).index("by_slug", ["merchantSlug"]),
  merchantAddons: defineTable({ merchantSlug: v.string(), addonId: v.string(), addonName: v.string(), priceUsdCents: v.number(), category: v.string(), status: v.string(), createdAt: v.number() }).index("by_slug", ["merchantSlug"]),
  railCredentials: defineTable({ rail: v.string(), mode: v.string(), publicKey: v.string(), secretKeyMasked: v.string(), status: v.string(), updatedAt: v.number() }).index("by_rail", ["rail"]),
  migratedDomains: defineTable({ domain: v.string(), sourceHost: v.string(), targetCloudflareWorker: v.string(), merchantSlug: v.string(), status: v.string(), createdAt: v.number() }).index("by_domain", ["domain"]),
});
