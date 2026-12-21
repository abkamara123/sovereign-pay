"use client";
import { useState, useEffect } from "react";
import { KeyRound, Globe2, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function MasterHQAdmin() {
  const [adminPin, setAdminPin] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [overview, setOverview] = useState<any>({ merchants: [], addons: [], rails: [], domains: [] });
  const [rail, setRail] = useState("stripe_us_global");
  const [pubKey, setPubKey] = useState("");
  const [secKey, setSecKey] = useState("");
  const [domainsText, setDomainsText] = useState("sierrastar.com\nfreetownexpress.com\nafromarket.io");
  const [statusMsg, setStatusMsg] = useState("");

  const load = async () => { const r = await fetch("/api/v1/backoffice"); const d = await r.json(); if (d.ok) setOverview(d); };
  useEffect(() => { if (unlocked) load(); }, [unlocked]);
  if (!unlocked) return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center p-6">
      <form onSubmit={e => { e.preventDefault(); if (adminPin === "SOVEREIGN2027") setUnlocked(true); else setStatusMsg("Invalid HQ Staff Passcode (Use SOVEREIGN2027)"); }} className="max-w-md w-full p-7 rounded-3xl bg-white shadow-sm border border-slate-200 space-y-4">
        <div className="text-xs font-mono text-amber-400">ROLE-PROTECTED HQ BACK OFFICE • STAFF & FOUNDER ACCESS</div>
        <h1 className="text-2xl font-bold text-slate-900">SovereignPay Master HQ Admin</h1>
        <input type="password" value={adminPin} onChange={e => setAdminPin(e.target.value)} placeholder="Enter HQ Passcode (SOVEREIGN2027)" className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 font-mono text-sm" />
        <button type="submit" className="w-full py-3 rounded-xl bg-amber-400 text-slate-950 font-bold text-sm">Unlock Master Operations Center</button>
        {statusMsg && <div className="text-xs text-rose-400 font-mono">{statusMsg}</div>}
      </form>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-6 sm:p-10">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex items-center justify-between border-b border-slate-200 pb-5">
          <div><div className="text-xs font-mono text-amber-400">FOUNDER & STAFF COMMAND • HERCULES.AI → CLOUDFLARE MIGRATOR • LIVE RAIL CREDENTIALS</div><h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">Master Sovereign HQ Back Office</h1></div>
          <a href="/" className="px-3 py-2 rounded-xl bg-white shadow-sm border border-slate-300 text-xs flex items-center gap-1"><ArrowLeft className="w-3.5 h-3.5" /> Treasury</a>
        </div>
        {statusMsg && <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono">{statusMsg}</div>}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-white shadow-sm border border-slate-200 space-y-4">
            <div className="font-bold text-amber-400 flex items-center gap-2"><Globe2 className="w-5 h-5" /> 1. Hercules.ai → Cloudflare 200-Domain Migrator</div>
            <p className="text-xs text-slate-600">Paste your Cloudflare-registered domains hosted on Hercules.ai to cut DNS over to SovereignPay & generate zero-Stripe-lock-in routing.</p>
            <textarea rows={4} value={domainsText} onChange={e => setDomainsText(e.target.value)} className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs" />
            <button onClick={async () => { const list = domainsText.split("\n").map(s => s.trim()).filter(Boolean); for (const dom of list) { await fetch("/api/v1/backoffice", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "migrate_domain", domain: dom, merchantSlug: dom.replace(/\./g, "-") }) }); } setStatusMsg(`✅ Queued ${list.length} domains from Hercules.ai -> Cloudflare SovereignPay!`); load(); }} className="w-full py-2.5 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs">Migrate Domains to Cloudflare + SovereignPay</button>
            <div className="text-xs font-mono text-slate-600">Migrated Domains ({overview.domains.length}): {overview.domains.slice(0, 6).map((d: any) => d.domain).join(", ")}</div>
          </div>
          <div className="p-6 rounded-2xl bg-white shadow-sm border border-slate-200 space-y-4">
            <div className="font-bold text-emerald-400 flex items-center gap-2"><KeyRound className="w-5 h-5" /> 2. Live Acquiring Rail Credentials Vault</div>
            <select value={rail} onChange={e => setRail(e.target.value)} className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs"><option value="stripe_us_global">Stripe (US / EU / Global Cards & Apple Pay)</option><option value="paypal_braintree">PayPal / Braintree (Global Wallets & Venmo)</option><option value="flutterwave_paystack">Flutterwave / Paystack (West, East & Southern Africa)</option><option value="orange_africell_switch">Orange Money / Africell Switch (Sierra Leone & UEMOA)</option><option value="usdc_treasury_wallet">USDC Institutional Treasury Wallet (Polygon/Base/Solana)</option></select>
            <input value={pubKey} onChange={e => setPubKey(e.target.value)} placeholder="Live Public / Client ID (e.g. pk_live_... or FLWPUBK_...)" className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs" />
            <input type="password" value={secKey} onChange={e => setSecKey(e.target.value)} placeholder="Live Secret / Webhook Key (Encrypted in Convex)" className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs" />
            <button onClick={async () => { if (!pubKey || !secKey) return; const r = await fetch("/api/v1/backoffice", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "save_rail", rail, publicKey: pubKey, secretKey: secKey }) }); const d = await r.json(); if (d.ok) { setStatusMsg(`✅ Connected ${rail} live credentials!`); setPubKey(""); setSecKey(""); load(); } }} className="w-full py-2.5 rounded-xl bg-emerald-400 text-slate-950 font-bold text-xs">Save & Activate Live Rail Credentials</button>
            <div className="space-y-1">{overview.rails.map((r: any) => (<div key={r._id} className="text-xs font-mono text-emerald-300 flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5" /> {r.rail}: {r.secretKeyMasked} ({r.status})</div>))}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
