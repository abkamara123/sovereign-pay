import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
const MSG: any = { en: "Session ready", fr: "Session prête", es: "Sesión lista", ar: "الجلسة جاهزة", de: "Sitzung bereit", zh: "收银台已就绪" };
function pickRail(c: string, u: string) {
  const cc = c.toUpperCase(), cur = u.toUpperCase();
  if (cur === "USDC" || cur === "USDT") return { rail: "sovereign_usdc_treasury", methods: ["USDC Instant", "USDT"] };
  if (cc === "US" || cc === "CA" || cur === "USD") return { rail: "north_america_stripe_paypal_ach", methods: ["Stripe Card / Apple Pay", "PayPal", "Venmo", "Cash App", "ACH"] };
  if (["GB", "DE", "FR", "ES", "IT", "NL"].includes(cc) || cur === "EUR" || cur === "GBP") return { rail: "europe_sepa_adyen_rail", methods: ["SEPA Instant", "PayPal", "Apple Pay", "Visa/Mastercard"] };
  if (["BR", "MX", "CO", "AR"].includes(cc) || cur === "BRL") return { rail: "south_america_pix_spei_rail", methods: ["PIX Instant", "SPEI", "Mercado Pago"] };
  if (["CN", "SG", "JP", "IN", "KR"].includes(cc) || cur === "CNY") return { rail: "asia_alipay_wechat_upi_rail", methods: ["Alipay+", "WeChat Pay", "UPI", "PayNow"] };
  if (["AE", "SA", "QA", "KW"].includes(cc) || cur === "AED") return { rail: "mena_checkout_mada_rail", methods: ["Mada", "Apple Pay", "UAE Direct Debit"] };
  if (["EG", "MA", "TN", "DZ"].includes(cc) || ["EGP", "MAD"].includes(cur)) return { rail: "north_africa_instapay_fawry_cmi", methods: ["InstaPay Egypt", "Fawry", "CMI Morocco", "Meeza"] };
  if (["NG", "GH", "SN", "CI", "SL", "ML", "BF", "GN", "BJ", "TG"].includes(cc) || ["NGN", "GHS", "XOF", "SLE"].includes(cur)) return { rail: "west_africa_flutterwave_wave_momo", methods: ["Paystack / Flutterwave", "Wave", "Orange Money", "MTN MoMo", "Africell Money"] };
  if (["KE", "TZ", "UG", "RW", "ET"].includes(cc) || ["KES", "TZS", "UGX", "RWF"].includes(cur)) return { rail: "east_africa_mpesa_airtel_rail", methods: ["M-Pesa", "Airtel Money", "MTN MoMo", "PesaLink"] };
  if (["ZA", "ZM", "ZW", "BW", "NA", "CM", "CD"].includes(cc) || ["ZAR", "ZMW", "XAF"].includes(cur)) return { rail: "southern_central_africa_ozow_momo", methods: ["Ozow Instant EFT", "PayFast", "MTN MoMo", "Airtel Money"] };
  return { rail: "global_multi_rail", methods: ["Visa/Mastercard", "PayPal", "USDC"] };
}
export const createCheckoutSession = mutation({
  args: { merchantSlug: v.string(), amountCents: v.number(), currency: v.string(), buyerCountry: v.string(), locale: v.string(), mode: v.optional(v.string()) },
  handler: async (ctx, a) => {
    const now = Date.now(), loc = a.locale.toLowerCase();
    let m = await ctx.db.query("merchants").withIndex("by_slug", (q: any) => q.eq("slug", a.merchantSlug)).first();
    if (!m) { const id = await ctx.db.insert("merchants", { clerkUserId: "master", businessName: a.merchantSlug, slug: a.merchantSlug, isInternalPlatform: true, tier: "scale", customFeeBps: 215, fixedFeeCents: 25, defaultCurrency: "USD", kybStatus: "verified", createdAt: now }); m = await ctx.db.get(id); }
    const r = pickRail(a.buyerCountry, a.currency);
    const fee = Math.round((a.amountCents * m!.customFeeBps) / 10000) + m!.fixedFeeCents;
    const net = Math.max(0, a.amountCents - fee);
    const sessionId = await ctx.db.insert("checkoutSessions", { merchantId: m!._id, amountCents: a.amountCents, currency: a.currency.toUpperCase(), buyerCountry: a.buyerCountry.toUpperCase(), selectedRail: r.rail, locale: loc, platformFeeCents: fee, netMerchantCents: net, status: "open", mode: a.mode || "sandbox", createdAt: now });
    return { sessionId, locale: loc, message: MSG[loc] || MSG.en, selectedRail: r.rail, availableMethods: r.methods, amountCents: a.amountCents, currency: a.currency.toUpperCase(), platformFeeCents: fee, netMerchantCents: net };
  },
});
export const getSession = query({
  args: { sessionId: v.id("checkoutSessions") },
  handler: async (ctx, a) => {
    const s = await ctx.db.get(a.sessionId);
    if (!s) return null;
    const m = await ctx.db.get(s.merchantId);
    const r = pickRail(s.buyerCountry, s.currency);
    return { ...s, merchantName: m?.businessName || "Sovereign Merchant", availableMethods: r.methods };
  },
});
