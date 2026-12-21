"use client";
import { useState, useEffect } from "react";
import { CreditCard, Link2, Users, Package, FileText, Landmark, ShieldAlert, Sparkles, Code2, Copy, ArrowLeft, Repeat, CheckCircle2 } from "lucide-react";

const TABS = [
  { id: "payments", label: "Payments & Refunds", icon: CreditCard },
  { id: "balances", label: "Balances & T+0 Payouts", icon: Landmark },
  { id: "links", label: "Payment Links & QR", icon: Link2 },
  { id: "products", label: "Products & Catalog", icon: Package },
  { id: "customers", label: "Customers CRM", icon: Users },
  { id: "invoices", label: "B2B Invoices", icon: FileText },
  { id: "subscriptions", label: "Plans & Subscriptions", icon: Repeat },
  { id: "disputes", label: "Disputes & AI Shield", icon: ShieldAlert },
  { id: "addons", label: "20 Risk & GTM Add-Ons", icon: Sparkles },
  { id: "developers", label: "Developers & API Keys", icon: Code2 },
];

const ADDONS = [
  { id: "cb_shield", name: "1. Sovereign Chargeback Shield", price: 49, cat: "Risk & Margin" },
  { id: "ai_fraud", name: "2. Pre-Charge AI Fraud & Margin Guard", price: 29, cat: "Risk & Margin" },
  { id: "global_tax", name: "3. Global Tax, VAT & GST Auto-Engine", price: 39, cat: "Risk & Margin" },
  { id: "wc_advance", name: "4. Instant T+0 Working Capital Advance", price: 99, cat: "Risk & Margin" },
  { id: "cart_rec", name: "5. Abandoned Cart & Failed-Pay Recovery", price: 25, cat: "Risk & Margin" },
  { id: "split_pay", name: "6. Marketplace & Vendor Split Engine", price: 35, cat: "Risk & Margin" },
  { id: "b2b_inv", name: "7. Recurring Billing & B2B Invoicing", price: 29, cat: "Risk & Margin" },
  { id: "whitelabel", name: "8. Custom Domain White-Label Checkout", price: 19, cat: "Risk & Margin" },
  { id: "vip_desk", name: "9. Dedicated Human Underwriter & 24/7 Desk", price: 99, cat: "Risk & Margin" },
  { id: "erp_sync", name: "10. QuickBooks & Xero Double-Entry Sync", price: 19, cat: "Risk & Margin" },
  { id: "ai_video", name: "11. Merchant AI Video Studio (HeyGen/Synthesia)", price: 49, cat: "Merchant GTM" },
  { id: "social_10", name: "12. 24/7 Top-10 Social Auto-Publisher", price: 39, cat: "Merchant GTM" },
  { id: "prog_ads", name: "13. Programmatic Retargeting Ad Launcher", price: 59, cat: "Merchant GTM" },
  { id: "aff_hub", name: "14. Viral Customer Referral & Affiliate Engine", price: 29, cat: "Merchant GTM" },
  { id: "wa_bot", name: "15. WhatsApp & Telegram Checkout Bot", price: 35, cat: "Merchant GTM" },
  { id: "upsell", name: "16. 1-Click Post-Purchase Upsell Funnel", price: 25, cat: "Merchant GTM" },
  { id: "geo_fx", name: "17. Geo-Localized Currency Auto-Converter", price: 19, cat: "Merchant GTM" },
  { id: "creator_pay", name: "18. Creator & Influencer Global Payout Hub", price: 29, cat: "Merchant GTM" },
  { id: "seo_pages", name: "19. Programmatic 6-Language SEO Storefront", price: 29, cat: "Merchant GTM" },
  { id: "flash_sale", name: "20. Flash-Sale Countdown & Urgency Engine", price: 15, cat: "Merchant GTM" },
];
export default function MerchantBackOffice() {
  const [tab, setTab] = useState("payments");
  const [slug, setSlug] = useState("sierra-star-restaurant");
  const [ws, setWs] = useState<any>({ products: [], customers: [], invoices: [], refunds: [], sessions: [], keys: [] });
  const [treasury, setTreasury] = useState<any[]>([]);
  const [msg, setMsg] = useState("");
  const [linkAmt, setLinkAmt] = useState(150);
  const [linkCur, setLinkCur] = useState("USD");
  const [genLink, setGenLink] = useState("");
  const [prodName, setProdName] = useState("");
  const [prodPrice, setProdPrice] = useState(99);
  const [custName, setCustName] = useState("");
  const [custEmail, setCustEmail] = useState("");
  const [invEmail, setInvEmail] = useState("");
  const [invAmt, setInvAmt] = useState(500);
  const [payOutRail, setPayOutRail] = useState("Instant USDC Wallet");
  const [payOutDest, setPayOutDest] = useState("");
  const [payOutAmt, setPayOutAmt] = useState(100);
  const [payOutCur, setPayOutCur] = useState("USD");

  const load = async () => {
    const [r1, r2] = await Promise.all([fetch("/api/v1/parity?slug=" + encodeURIComponent(slug)), fetch("/api/v1/treasury?slug=" + encodeURIComponent(slug))]);
    const d1 = await r1.json(), d2 = await r2.json();
    if (d1.ok) setWs(d1);
    if (d2.balances) setTreasury(d2.balances);
  };
  useEffect(() => { load(); }, [slug]);
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col md:flex-row">
      <aside className="w-full md:w-64 bg-white border-b md:border-r border-slate-200 p-5 flex flex-col justify-between">
        <div className="space-y-5">
          <div><div className="text-[11px] font-mono text-indigo-600 font-bold">SOVEREIGNPAY WORKSPACE</div><input value={slug} onChange={e => setSlug(e.target.value)} className="mt-2 text-xs font-mono" /></div>
          <nav className="space-y-1">{TABS.map(t => { const Icon = t.icon; return (<button key={t.id} onClick={() => setTab(t.id)} className={"w-full justify-start text-left text-xs px-3 py-2.5 rounded-lg " + (tab === t.id ? "bg-indigo-600 text-white" : "bg-transparent text-slate-700 hover:bg-slate-100")}><Icon className="w-4 h-4" /> {t.label}</button>); })}</nav>
        </div>
        <div className="pt-4 border-t border-slate-200 space-y-2"><a href="/" className="text-xs font-semibold text-slate-600 flex items-center gap-1.5"><ArrowLeft className="w-4 h-4" /> Checkout Router</a><a href="/gtm" className="text-xs font-semibold text-indigo-600 flex items-center gap-1.5"><Sparkles className="w-4 h-4" /> 2027 GTM Studio</a></div>
      </aside>
      <main className="flex-1 p-6 sm:p-10 max-w-6xl space-y-6">
        {msg && <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono">{msg}</div>}
        {tab === "payments" && (<section className="space-y-4"><h2>Transactions & 1-Click Refunds</h2><div className="overflow-auto"><table className="w-full text-left text-xs"><thead className="border-b border-slate-200 text-slate-500"><tr><th className="py-2">Session</th><th>Amount</th><th>Rail</th><th>Status</th><th>Action</th></tr></thead><tbody>{ws.sessions.map((s: any) => (<tr key={s._id} className="border-b border-slate-100"><td className="py-2.5 font-mono">{s._id.slice(0, 12)}...</td><td className="font-bold">{(s.amountCents/100).toFixed(2)} {s.currency}</td><td className="font-mono">{s.selectedRail}</td><td><span className="px-2 py-0.5 rounded bg-slate-100 font-mono">{s.status}</span></td><td>{s.status === "settled" && <button onClick={async () => { const r = await fetch("/api/v1/parity", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "refund", sessionId: s._id }) }); const d = await r.json(); setMsg(d.ok ? "Refunded " + (d.refundedCents/100) + " " + d.currency : d.error); load(); }} className="py-1 px-2.5 text-[11px] bg-rose-600">Refund</button>}</td></tr>))}</tbody></table></div></section>)}
        {tab === "balances" && (<section className="space-y-5"><h2>Multi-Currency Balances & T+0 Payouts</h2><div className="grid sm:grid-cols-3 gap-3">{treasury.map((b: any) => (<div key={b._id} className="p-4 rounded-xl border border-slate-200"><div className="text-[11px] font-mono text-slate-500">{b.accountCode}</div><div className="text-lg font-bold text-emerald-700 mt-1">{(b.balanceCents/100).toFixed(2)} {b.currency}</div></div>))}</div><div className="grid sm:grid-cols-4 gap-3 pt-4 border-t border-slate-200"><select value={payOutRail} onChange={e => setPayOutRail(e.target.value)}><option>Instant USDC Wallet</option><option>Orange / Africell / M-Pesa / MTN</option><option>Local Bank (ACH / SEPA / NIP / EFT)</option><option>SWIFT Wire</option></select><input value={payOutDest} onChange={e => setPayOutDest(e.target.value)} placeholder="Wallet / Phone / IBAN" /><div className="flex gap-2"><input type="number" value={payOutAmt} onChange={e => setPayOutAmt(Number(e.target.value))} /><select value={payOutCur} onChange={e => setPayOutCur(e.target.value)}><option>USD</option><option>USDC</option><option>EUR</option><option>GBP</option><option>NGN</option><option>KES</option><option>SLE</option></select></div><button onClick={async () => { if (!payOutDest) return; const r = await fetch("/api/v1/payouts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ merchantSlug: slug, currency: payOutCur, amountCents: payOutAmt * 100, rail: payOutRail, destination: payOutDest }) }); const d = await r.json(); setMsg(d.ok ? "T+0 Payout Sent: " + payOutAmt + " " + payOutCur : d.error); load(); }}>Withdraw (T+0)</button></div></section>)}
        {tab === "links" && (<section className="space-y-4"><h2>No-Code Payment Link Generator</h2><div className="grid sm:grid-cols-3 gap-3"><input type="number" value={linkAmt} onChange={e => setLinkAmt(Number(e.target.value))} /><select value={linkCur} onChange={e => setLinkCur(e.target.value)}><option>USD</option><option>EUR</option><option>GBP</option><option>NGN</option><option>KES</option><option>ZAR</option><option>SLE</option><option>USDC</option></select><button onClick={async () => { const r = await fetch("/api/v1/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ merchantSlug: slug, amountCents: linkAmt * 100, currency: linkCur, buyerCountry: "US", locale: "en" }) }); const d = await r.json(); if (d.sessionId) setGenLink(origin + "/checkout/" + d.sessionId); }}>Create Link</button></div>{genLink && <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200 text-xs font-mono flex items-center justify-between gap-3"><span className="truncate">{genLink}</span><button onClick={() => { navigator.clipboard.writeText(genLink); setMsg("Copied Link!"); }} className="py-1.5 px-3 text-xs shrink-0"><Copy className="w-3.5 h-3.5" /> Copy</button></div>}</section>)}
        {tab === "products" && (<section className="space-y-4"><h2>Products & Catalog</h2><div className="grid sm:grid-cols-3 gap-3"><input value={prodName} onChange={e => setProdName(e.target.value)} placeholder="Product Name" /><input type="number" value={prodPrice} onChange={e => setProdPrice(Number(e.target.value))} /><button onClick={async () => { if (!prodName) return; await fetch("/api/v1/parity", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "product", merchantSlug: slug, name: prodName, priceCents: prodPrice * 100, currency: "USD" }) }); setProdName(""); load(); }}>Add Product</button></div><div className="grid sm:grid-cols-3 gap-3">{ws.products.map((pr: any) => (<div key={pr._id} className="p-4 rounded-xl border border-slate-200"><div className="font-bold text-sm">{pr.name}</div><div className="text-xs text-emerald-700 font-mono mt-1">${(pr.priceCents/100).toFixed(2)} {pr.currency}</div></div>))}</div></section>)}
        {tab === "customers" && (<section className="space-y-4"><h2>Customer Directory & CRM</h2><div className="grid sm:grid-cols-3 gap-3"><input value={custName} onChange={e => setCustName(e.target.value)} placeholder="Full Name" /><input value={custEmail} onChange={e => setCustEmail(e.target.value)} placeholder="Email" /><button onClick={async () => { if (!custEmail) return; await fetch("/api/v1/parity", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "customer", merchantSlug: slug, name: custName || "Buyer", email: custEmail, country: "US" }) }); setCustName(""); setCustEmail(""); load(); }}>Save Customer</button></div><div className="space-y-2">{ws.customers.map((c: any) => (<div key={c._id} className="p-3 rounded-xl border border-slate-200 text-xs flex justify-between"><span><strong>{c.name}</strong> ({c.email})</span><span className="font-mono">{c.country}</span></div>))}</div></section>)}
        {tab === "invoices" && (<section className="space-y-4"><h2>Hosted B2B Invoicing</h2><div className="grid sm:grid-cols-3 gap-3"><input value={invEmail} onChange={e => setInvEmail(e.target.value)} placeholder="Client Email" /><input type="number" value={invAmt} onChange={e => setInvAmt(Number(e.target.value))} /><button onClick={async () => { if (!invEmail) return; await fetch("/api/v1/parity", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "invoice", merchantSlug: slug, customerEmail: invEmail, amountCents: invAmt * 100, currency: "USD", dueDate: "Net-30" }) }); setInvEmail(""); load(); }}>Send Invoice</button></div><div className="space-y-2">{ws.invoices.map((i: any) => (<div key={i._id} className="p-3 rounded-xl border border-slate-200 text-xs flex justify-between"><span>{i.customerEmail} • <strong>${(i.amountCents/100).toFixed(2)} {i.currency}</strong></span><span className="font-mono text-emerald-700">{i.status.toUpperCase()} ({i.dueDate})</span></div>))}</div></section>)}
        {tab === "subscriptions" && (<section className="space-y-4"><h2>Merchant SaaS Plan & Interchange++ Tier</h2><div className="grid sm:grid-cols-3 gap-4">{[{ id: "starter", name: "Starter", price: "$0/mo", rate: "2.15% + $0.25" }, { id: "growth", name: "Growth", price: "$79/mo", rate: "1.75% + $0.25" }, { id: "scale", name: "Scale", price: "$249/mo", rate: "1.45% + $0.25" }].map(pl => (<div key={pl.id} className="p-5 rounded-xl border border-slate-200 space-y-3"><div className="font-bold text-base">{pl.name} — <span className="text-indigo-600">{pl.price}</span></div><div className="text-xs font-mono text-emerald-700">{pl.rate}</div><button onClick={async () => { const r = await fetch("/api/v1/subscriptions", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ merchantSlug: slug, plan: pl.id }) }); const d = await r.json(); setMsg(d.ok ? "Activated " + pl.name + " plan!" : d.error); }} className="w-full py-2 text-xs">Select {pl.name}</button></div>))}</div></section>)}
        {tab === "disputes" && (<section className="space-y-4"><h2>Pre-Charge AI Shield, Zero-Freeze Underwriting & Refund Ledger</h2><div className="grid sm:grid-cols-3 gap-4"><div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50"><div className="text-xs font-bold text-emerald-800 flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4" /> Underwriting</div><div className="text-sm font-bold mt-1">HUMAN-IN-THE-LOOP APPROVED</div></div><div className="p-4 rounded-xl border border-slate-200"><div className="text-xs font-bold text-slate-600">Fraud Shield</div><div className="text-sm font-bold mt-1">ACTIVE (3DS + AI)</div></div><div className="p-4 rounded-xl border border-slate-200"><div className="text-xs font-bold text-slate-600">Refunds Issued</div><div className="text-sm font-bold mt-1">{ws.refunds.length} Reversals</div></div></div><div className="space-y-2">{ws.refunds.map((rf: any) => (<div key={rf._id} className="p-3 rounded-xl border border-slate-200 text-xs flex justify-between"><span>Refunded <strong>{(rf.amountCents/100).toFixed(2)} {rf.currency}</strong></span><span className="font-mono">{rf.sessionId.slice(0, 12)}...</span></div>))}</div></section>)}
        {tab === "addons" && (<section className="space-y-4"><h2>20 Monetized Risk, Margin & GTM Growth Add-Ons</h2><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{ADDONS.map(a => (<div key={a.id} className="p-4 rounded-xl border border-slate-200 flex flex-col justify-between space-y-3"><div><div className="text-[10px] font-mono text-indigo-600">{a.cat} • ${a.price}/mo</div><div className="font-bold text-sm mt-1">{a.name}</div></div><button onClick={async () => { const r = await fetch("/api/v1/backoffice", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "buy_addon", merchantSlug: slug, addonId: a.id, addonName: a.name, priceUsdCents: a.price * 100, category: a.cat }) }); const d = await r.json(); if (d.ok) setMsg("Activated " + a.name + " ($" + a.price + "/mo)!"); }} className="py-2 text-xs">Enable Add-On (${a.price}/mo)</button></div>))}</div></section>)}
        {tab === "developers" && (<section className="space-y-4"><h2>Developers, API Keys & 3-Line Store Embed</h2><pre>{`<script src="${origin}/sdk/sovereign.js"></script>\n<button onclick="SovereignPay.checkout({ merchantSlug: '${slug}', amountCents: 25000, currency: 'USD', country: 'US' })">Pay Now</button>`}</pre><div className="space-y-2">{ws.keys.length === 0 ? <div className="text-xs text-slate-500">No keys for this slug yet. Visit <a href="/onboard" className="text-indigo-600 underline">/onboard</a> to mint keys.</div> : ws.keys.map((k: any) => (<div key={k._id} className="p-3 rounded-xl border border-slate-200 text-xs font-mono">Publishable: {k.publishableKey} | Secret: {k.secretKeyHash}</div>))}</div></section>)}
      </main>
    </div>
  );
}
