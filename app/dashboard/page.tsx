"use client";
import { useState } from "react";
import { ShieldCheck, Megaphone, CheckCircle2, ArrowLeft, Store } from "lucide-react";

const ADDONS = [
  { id: "cb_shield", name: "1. Sovereign Chargeback Shield", price: 49, cat: "Risk & Margin", desc: "100% chargeback liability protection & automated dispute evidence." },
  { id: "ai_fraud", name: "2. Pre-Charge AI Fraud & Margin Guard", price: 29, cat: "Risk & Margin", desc: "Stops stolen cards & margin leakage before settlement." },
  { id: "global_tax", name: "3. Global Tax, VAT & GST Auto-Engine", price: 39, cat: "Risk & Margin", desc: "Automated VAT/GST calculation & compliance across 140+ countries." },
  { id: "wc_advance", name: "4. Instant T+0 Working Capital Advance", price: 99, cat: "Risk & Margin", desc: "Upfront inventory cash advance repaid from daily sales." },
  { id: "cart_rec", name: "5. Abandoned Cart & Failed-Pay Recovery", price: 25, cat: "Risk & Margin", desc: "Smart retry + WhatsApp/SMS payment links (+18% recovery)." },
  { id: "split_pay", name: "6. Marketplace & Vendor Split Engine", price: 35, cat: "Risk & Margin", desc: "Automated multi-party split payouts on every checkout." },
  { id: "b2b_inv", name: "7. Recurring Billing & B2B Invoicing", price: 29, cat: "Risk & Margin", desc: "Subscriptions, dunning & net-30 corporate invoices." },
  { id: "whitelabel", name: "8. Custom Domain White-Label Checkout", price: 19, cat: "Risk & Margin", desc: "Host checkout on yourstore.com with zero SovereignPay badge." },
  { id: "vip_desk", name: "9. Dedicated Human Underwriter & 24/7 Desk", price: 99, cat: "Risk & Margin", desc: "Named risk manager guaranteeing zero freezes on viral spikes." },
  { id: "erp_sync", name: "10. QuickBooks & Xero Double-Entry Sync", price: 19, cat: "Risk & Margin", desc: "Real-time automated bookkeeping export." },
  { id: "ai_video", name: "11. Merchant AI Video Studio (HeyGen/Synthesia)", price: 49, cat: "Merchant GTM", desc: "Auto-generate 6-language product video ads with checkout links." },
  { id: "social_10", name: "12. 24/7 Top-10 Social Auto-Publisher", price: 39, cat: "Merchant GTM", desc: "Auto-publish shoppable posts to TikTok, YouTube, IG, X & WhatsApp." },
  { id: "prog_ads", name: "13. Programmatic Retargeting Ad Launcher", price: 59, cat: "Merchant GTM", desc: "1-click Meta, TikTok & Google Shopping ad campaigns." },
  { id: "aff_hub", name: "14. Viral Customer Referral & Affiliate Engine", price: 29, cat: "Merchant GTM", desc: "Pay buyers instant mobile money or USDC commissions for referrals." },
  { id: "wa_bot", name: "15. WhatsApp & Telegram Checkout Bot", price: 35, cat: "Merchant GTM", desc: "Let buyers pay via Mobile Money, PayPal or Apple Pay inside chat." },
  { id: "upsell", name: "16. 1-Click Post-Purchase Upsell Funnel", price: 25, cat: "Merchant GTM", desc: "Boost average order value by 20% right after payment." },
  { id: "geo_fx", name: "17. Geo-Localized Currency Auto-Converter", price: 19, cat: "Merchant GTM", desc: "Auto-display local prices (NGN, KES, SLE, EUR, BRL, AED) globally." },
  { id: "creator_pay", name: "18. Creator & Influencer Global Payout Hub", price: 29, cat: "Merchant GTM", desc: "Pay TikTok & YouTube influencers worldwide in 1 click." },
  { id: "seo_pages", name: "19. Programmatic 6-Language SEO Storefront", price: 29, cat: "Merchant GTM", desc: "Auto-generate Google-indexed localized product pages." },
  { id: "flash_sale", name: "20. Flash-Sale Countdown & Urgency Engine", price: 15, cat: "Merchant GTM", desc: "High-converting countdown timers & flash discount links." },
];
export default function MerchantBackOffice() {
  const [slug, setSlug] = useState("sierra-star-restaurant");
  const [active, setActive] = useState<string[]>([]);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const buyAddon = async (a: any) => {
    setBusy(true);
    const r = await fetch("/api/v1/backoffice", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "buy_addon", merchantSlug: slug, addonId: a.id, addonName: a.name, priceUsdCents: a.price * 100, category: a.cat }) });
    const d = await r.json();
    if (d.ok) { setActive([...active, a.id]); setMsg(`✅ Activated ${a.name} ($${a.price}/mo) — credited to SovereignPay Ledger!`); }
    setBusy(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-6 sm:p-10">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div><div className="text-xs font-mono text-emerald-400">MERCHANT SELF-SERVE BACK OFFICE • MONETIZED ADD-ON MARKETPLACE</div><h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1 flex items-center gap-2"><Store className="w-6 h-6 text-amber-400" /> Store Owner Command Center & 20 Growth/Risk Add-Ons</h1></div>
          <div className="flex items-center gap-3"><input value={slug} onChange={e => setSlug(e.target.value)} className="px-3 py-2 rounded-xl bg-white shadow-sm border border-slate-300 font-mono text-xs" /><a href="/" className="px-3 py-2 rounded-xl bg-white shadow-sm border border-slate-300 text-xs flex items-center gap-1"><ArrowLeft className="w-3.5 h-3.5" /> Treasury</a></div>
        </div>
        {msg && <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono">{msg}</div>}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ADDONS.map(a => (
            <div key={a.id} className="p-5 rounded-2xl bg-white shadow-sm border border-slate-200 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between"><span className={"text-[10px] font-mono px-2 py-0.5 rounded " + (a.cat === "Merchant GTM" ? "bg-amber-500/10 text-amber-400" : "bg-sky-500/10 text-sky-400")}>{a.cat}</span><span className="font-bold text-emerald-400 text-sm">${a.price}/mo</span></div>
                <div className="font-bold text-sm text-slate-900">{a.name}</div>
                <p className="text-xs text-slate-600 leading-relaxed">{a.desc}</p>
              </div>
              <button disabled={busy || active.includes(a.id)} onClick={() => buyAddon(a)} className={"w-full py-2 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 " + (active.includes(a.id) ? "bg-emerald-500/20 text-emerald-300" : "bg-amber-400 hover:bg-amber-300 text-slate-950")}>{active.includes(a.id) ? <><CheckCircle2 className="w-3.5 h-3.5" /> Active on Store</> : <>{a.cat === "Merchant GTM" ? <Megaphone className="w-3.5 h-3.5" /> : <ShieldCheck className="w-3.5 h-3.5" />} Enable Add-On</>}</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
