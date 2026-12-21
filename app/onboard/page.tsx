"use client";
import { useState } from "react";
import { ShieldCheck, Key, Copy, Check, ArrowLeft, Store } from "lucide-react";

export default function MerchantOnboard() {
  const [name, setName] = useState("");
  const [country, setCountry] = useState("US");
  const [platform, setPlatform] = useState("Shopify");
  const [currency, setCurrency] = useState("USD");
  const [res, setRes] = useState<any>(null);
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);

  const submit = async (e: any) => {
    e.preventDefault(); if (!name.trim()) return; setBusy(true);
    const r = await fetch("/api/v1/merchants/onboard", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ businessName: name, country, storePlatform: platform, defaultCurrency: currency }) });
    setRes(await r.json()); setBusy(false);
  };
  const origin = typeof window !== "undefined" ? window.location.origin : "https://workers.dev";
  const snippet = res ? `<script src="${origin}/sdk/sovereign.js"></script>\n<button onclick="SovereignPay.checkout({ merchantSlug: '${res.merchantSlug}', amountCents: 25000, currency: '${currency}', country: '${country}' })">Pay Now</button>` : "";
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-6 sm:p-10">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="flex items-center justify-between border-b border-slate-200 pb-5">
          <div><div className="text-xs font-mono text-emerald-400">ZERO 120-DAY FREEZES • NO US EIN REQUIRED • 195+ COUNTRIES</div><h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1 flex items-center gap-2"><Store className="w-6 h-6 text-amber-400" /> Migrate Your Store to SovereignPay</h1></div>
          <a href="/" className="px-3 py-2 rounded-xl bg-white shadow-sm border border-slate-300 text-xs flex items-center gap-1"><ArrowLeft className="w-3.5 h-3.5" /> Home</a>
        </div>
        {!res ? (
          <form onSubmit={submit} className="p-6 rounded-2xl bg-white shadow-sm border border-slate-200 space-y-4">
            <div><label className="text-xs text-slate-600 block mb-1">Business or Store Name</label><input required value={name} onChange={e => setName(e.target.value)} placeholder="e.g. AfroStyle Apparel or Apex Commerce" className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-sm" /></div>
            <div className="grid sm:grid-cols-3 gap-4">
              <div><label className="text-xs text-slate-600 block mb-1">Store Platform</label><select value={platform} onChange={e => setPlatform(e.target.value)} className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-sm"><option>Shopify</option><option>Amazon Seller</option><option>WooCommerce</option><option>BigCommerce</option><option>Walmart Marketplace</option><option>Custom App / SaaS</option></select></div>
              <div><label className="text-xs text-slate-600 block mb-1">Country Code (No US EIN Needed)</label><input value={country} onChange={e => setCountry(e.target.value.toUpperCase())} maxLength={2} className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 font-mono text-sm" /></div>
              <div><label className="text-xs text-slate-600 block mb-1">Settlement Currency</label><select value={currency} onChange={e => setCurrency(e.target.value)} className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 font-mono text-sm"><option>USD</option><option>USDC</option><option>EUR</option><option>GBP</option><option>NGN</option><option>KES</option><option>ZAR</option><option>EGP</option><option>SLE</option><option>AED</option><option>CNY</option><option>BRL</option></select></div>
            </div>
            <button type="submit" disabled={busy} className="w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm flex items-center justify-center gap-2"><Key className="w-4 h-4" /> Approve Store & Generate Live API Keys</button>
          </form>
        ) : (
          <div className="p-6 rounded-2xl bg-white shadow-sm border border-emerald-500/40 space-y-5">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm"><ShieldCheck className="w-5 h-5" /> {res.kybStatus}</div>
            <div className="grid sm:grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200"><div className="text-slate-600">Merchant Slug</div><div className="text-slate-900 mt-1">{res.merchantSlug}</div></div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200"><div className="text-slate-600">Publishable Key</div><div className="text-amber-400 mt-1">{res.publishableKey}</div></div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 sm:col-span-2"><div className="text-slate-600">Secret Key (Save Securely)</div><div className="text-emerald-400 mt-1">{res.secretKey}</div></div>
            </div>
            <div className="space-y-2"><div className="flex items-center justify-between text-xs font-semibold text-slate-700"><span>3-Line Drop-In Store Checkout Snippet</span><button onClick={() => { navigator.clipboard.writeText(snippet); setCopied(true); }} className="text-amber-400 flex items-center gap-1">{copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />} Copy Code</button></div><pre className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-emerald-300 overflow-auto">{snippet}</pre></div>
          </div>
        )}
      </div>
    </div>
  );
}
