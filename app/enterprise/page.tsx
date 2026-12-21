"use client";
import { useState } from "react";
import { Layers, Webhook, CreditCard, Download, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function EnterpriseHub() {
  const [appNames, setAppNames] = useState("Sierra Star Restaurant\nFreetown Ride Express\nAfroMarket Global\nSovereign Health Clinic\nDiaspora Remit Hub");
  const [batchKeys, setBatchKeys] = useState<any[]>([]);
  const [subSlug, setSubSlug] = useState("sierra-star-restaurant");
  const [subPlan, setSubPlan] = useState("growth");
  const [subRes, setSubRes] = useState("");
  const [hookSession, setHookSession] = useState("");
  const [hookProvider, setHookProvider] = useState("orange_money_sl");
  const [hookRes, setHookRes] = useState("");
  const [busy, setBusy] = useState(false);

  const runBatch = async () => {
    setBusy(true);
    const apps = appNames.split("\n").map(s => s.trim()).filter(Boolean);
    const r = await fetch("/api/v1/merchants/batch-onboard", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ apps, country: "SL", currency: "USD" }) });
    const d = await r.json(); if (d.keys) setBatchKeys(d.keys); setBusy(false);
  };
  const downloadCsv = () => {
    const csv = ["businessName,merchantSlug,publishableKey,secretKey"].concat(batchKeys.map(k => `"${k.merchantSlug}","${k.merchantSlug}","${k.publishableKey}","${k.secretKey}"`)).join("\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = "sovereign-200-apps-keys.csv"; a.click();
  };
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-6 sm:p-10">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex items-center justify-between border-b border-slate-200 pb-5">
          <div><div className="text-xs font-mono text-amber-400">200-APP PORTFOLIO • SAAS RECURRING REVENUE • LIVE RAIL WEBHOOKS</div><h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">Enterprise Infrastructure & 200-App Key Factory</h1></div>
          <a href="/" className="px-3 py-2 rounded-xl bg-white shadow-sm border border-slate-300 text-xs flex items-center gap-1"><ArrowLeft className="w-3.5 h-3.5" /> Treasury</a>
        </div>
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white shadow-sm border border-slate-200 space-y-4">
            <div className="font-bold text-amber-400 flex items-center gap-2"><Layers className="w-5 h-5" /> 1. 200-App Batch Onboarding & CSV</div>
            <textarea rows={5} value={appNames} onChange={e => setAppNames(e.target.value)} className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs" />
            <button onClick={runBatch} disabled={busy} className="w-full py-2.5 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs">Generate Batch API Keys</button>
            {batchKeys.length > 0 && <button onClick={downloadCsv} className="w-full py-2.5 rounded-xl bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5"><Download className="w-4 h-4" /> Download {batchKeys.length} Keys (.CSV)</button>}
          </div>
          <div className="p-6 rounded-2xl bg-white shadow-sm border border-slate-200 space-y-4">
            <div className="font-bold text-emerald-400 flex items-center gap-2"><CreditCard className="w-5 h-5" /> 2. SaaS Merchant Subscription Tiers</div>
            <input value={subSlug} onChange={e => setSubSlug(e.target.value)} placeholder="merchant-slug" className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs" />
            <select value={subPlan} onChange={e => setSubPlan(e.target.value)} className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs"><option value="starter">Starter — $0/mo (2.15% + $0.25)</option><option value="growth">Growth — $79/mo (1.75% + $0.25 + Human Risk Shield)</option><option value="scale">Scale — $249/mo (1.45% + $0.25 + Dedicated Manager)</option></select>
            <button onClick={async () => { setBusy(true); const r = await fetch("/api/v1/subscriptions", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ merchantSlug: subSlug, plan: subPlan }) }); const d = await r.json(); setSubRes(d.ok ? `✅ Active ${d.plan.toUpperCase()} (${d.newFeeBps} bps)` : d.error); setBusy(false); }} className="w-full py-2.5 rounded-xl bg-emerald-400 text-slate-950 font-bold text-xs">Activate Plan & Credit SaaS Ledger</button>
            {subRes && <div className="text-xs font-mono text-emerald-300">{subRes}</div>}
          </div>
          <div className="p-6 rounded-2xl bg-white shadow-sm border border-slate-200 space-y-4">
            <div className="font-bold text-sky-400 flex items-center gap-2"><Webhook className="w-5 h-5" /> 3. Live Acquiring Webhook Receiver</div>
            <select value={hookProvider} onChange={e => setHookProvider(e.target.value)} className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs"><option value="stripe_us">Stripe US / Global Webhook</option><option value="paypal_global">PayPal / Braintree Webhook</option><option value="orange_money_sl">Orange Money / Africell Switch</option><option value="flutterwave_africa">Flutterwave / Paystack / M-Pesa</option><option value="usdc_onchain">USDC On-Chain Settlement</option></select>
            <input value={hookSession} onChange={e => setHookSession(e.target.value)} placeholder="Paste open sessionId to test live webhook" className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs" />
            <button onClick={async () => { setBusy(true); const r = await fetch("/api/v1/webhooks/rail", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ provider: hookProvider, sessionId: hookSession }) }); const d = await r.json(); setHookRes(d.ok ? `✅ Settled via ${d.provider}` : d.error); setBusy(false); }} className="w-full py-2.5 rounded-xl bg-sky-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5"><CheckCircle2 className="w-4 h-4" /> Trigger Live Rail Settlement</button>
            {hookRes && <div className="text-xs font-mono text-sky-300">{hookRes}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
