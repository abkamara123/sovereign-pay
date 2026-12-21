"use client";
import { useState } from "react";
import { Rocket, Video, Share2, Megaphone, Copy, Check, ArrowLeft, Globe } from "lucide-react";

const AUDIENCES = [
  "Shopify Store Owners (Anti-120-Day Freeze)",
  "Amazon FBA & Private Label Sellers",
  "Walmart Marketplace & Multi-Channel Sellers",
  "Temu / Shein / Cross-Border APAC Exporters",
  "WooCommerce & BigCommerce Global Merchants",
  "African, LATAM & MENA Founders Without US EIN",
];

export default function GTMStudio() {
  const [aud, setAud] = useState(AUDIENCES[0]);
  const [data, setData] = useState<any>(null);
  const [copied, setCopied] = useState("");
  const [busy, setBusy] = useState(false);

  const generate = async () => {
    setBusy(true);
    const r = await fetch("/api/v1/gtm/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ audience: aud, siteUrl: typeof window !== "undefined" ? window.location.origin : "" }) });
    setData(await r.json()); setBusy(false);
  };
  const copyText = (txt: string, key: string) => { navigator.clipboard.writeText(txt); setCopied(key); setTimeout(() => setCopied(""), 2000); };
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-6 sm:p-10">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <div><div className="text-xs font-mono text-amber-400">2027 LAUNCH COUNTDOWN • 24/7/365 AUTONOMOUS GTM ENGINE</div><h1 className="text-3xl font-bold text-slate-900 mt-1 flex items-center gap-2.5"><Rocket className="w-7 h-7 text-amber-400" /> SovereignPay Growth, AI Video & Top-10 Social Distribution Center</h1></div>
          <a href="/" className="px-4 py-2 rounded-xl bg-white shadow-sm border border-slate-300 text-xs font-semibold flex items-center gap-1.5"><ArrowLeft className="w-4 h-4" /> Back to Treasury</a>
        </div>
        <div className="p-6 rounded-2xl bg-white shadow-sm border border-slate-200 grid md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-8"><label className="text-xs text-slate-600 block mb-1">Target Merchant Audience (Shopify, Amazon, Walmart, Temu, Shein, Global)</label><select value={aud} onChange={e => setAud(e.target.value)} className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-sm">{AUDIENCES.map(a => <option key={a} value={a}>{a}</option>)}</select></div>
          <button onClick={generate} disabled={busy} className="md:col-span-4 py-3 px-6 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm">Generate 24/7 Campaign & AI Video</button>
        </div>
        {data && (
          <div className="space-y-8">
            <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-mono text-emerald-300"><Globe className="w-4 h-4 inline mr-1.5" /> Tracked Onboarding Link: <strong>{data.onboardingLink}</strong></div>
              <button onClick={() => copyText(data.onboardingLink, "link")} className="px-3 py-1.5 rounded-lg bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1">{copied === "link" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />} Copy Link</button>
            </div>
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-white shadow-sm border border-slate-200 space-y-3"><div className="font-bold text-amber-400 flex items-center gap-2"><Video className="w-5 h-5" /> HeyGen & Synthesia AI Video Payload (Ready for API)</div><pre className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-emerald-300 overflow-auto max-h-72">{JSON.stringify({ heygen: data.heygenPayload, synthesia: data.synthesiaPayload }, null, 2)}</pre></div>
              <div className="p-6 rounded-2xl bg-white shadow-sm border border-slate-200 space-y-3"><div className="font-bold text-amber-400 flex items-center gap-2"><Megaphone className="w-5 h-5" /> Programmatic Display & Search Ad Creatives</div><div className="space-y-3">{data.programmaticAds.map((ad: any) => (<div key={ad.network} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1"><div className="text-[11px] font-mono text-amber-400">{ad.network}</div><div className="font-bold text-sm text-slate-900">{ad.headline}</div><div className="text-xs text-slate-600">CTA: {ad.cta} • {ad.url}</div></div>))}</div></div>
            </div>
            <div className="p-6 rounded-2xl bg-white shadow-sm border border-slate-200 space-y-4"><div className="font-bold text-slate-900 flex items-center gap-2"><Share2 className="w-5 h-5 text-amber-400" /> Top 10 Global Social Platforms 24/7/365 Distribution Queue</div><div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">{data.top10SocialDistribution.map((s: any) => (<div key={s.platform} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2"><div className="text-xs font-bold text-amber-400">{s.platform}</div><p className="text-[11px] text-slate-700 line-clamp-4">{s.postCopy}</p><button onClick={() => copyText(s.postCopy, s.platform)} className="w-full py-1.5 rounded bg-slate-800 text-[11px] font-semibold text-slate-900">{copied === s.platform ? "Copied!" : "Copy Post + Link"}</button></div>))}</div></div>
          </div>
        )}
      </div>
    </div>
  );
}
