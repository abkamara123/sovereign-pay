"use client";
import { ArrowRight, ShieldCheck, CheckCircle2, CreditCard, Globe2, Zap } from "lucide-react";

export default function SovereignPayHome() {
  return (
    <div className="min-h-screen bg-white text-[#0A2540]">
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-100 px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <a href="/" className="font-extrabold text-xl tracking-tight text-[#0A2540]">sovereign<span className="text-[#635BFF]">pay</span></a>
          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#0A2540]">
            <a href="#solutions" className="hover:text-[#635BFF]">Products</a>
            <a href="#protection" className="hover:text-[#635BFF]">Zero-Freeze Shield</a>
            <a href="#connect" className="hover:text-[#635BFF]">Platforms & Splits</a>
            <a href="#pricing" className="hover:text-[#635BFF]">Pricing</a>
            <a href="https://workers.dev" target="_blank" className="hover:text-[#635BFF]">SovereignGTM OS</a>
          </nav>
          <div className="flex items-center gap-3">
            <a href="/dashboard" className="px-4 py-2 rounded-full text-xs font-bold text-[#0A2540] border border-slate-200 hover:bg-slate-50">Sign in ›</a>
            <a href="/onboard" className="px-4 py-2 rounded-full bg-[#635BFF] text-white text-xs font-bold hover:bg-[#5248F5]">Get started ›</a>
          </div>
        </div>
      </header>

      <div className="relative overflow-hidden border-b border-slate-100">
        <div className="pointer-events-none absolute -top-24 -right-24 w-[620px] h-[620px] rounded-full bg-gradient-to-tr from-[#635BFF]/30 via-pink-400/20 to-amber-300/35 blur-3xl" />
        <div className="max-w-6xl mx-auto px-6 py-20 lg:py-24 relative">
          <div className="max-w-2xl space-y-6">
            <div className="text-xs font-mono font-semibold text-slate-500">Global corridors running on SovereignPay: <span className="text-[#0A2540] font-bold">195 Countries • 0.00% Freeze Rate</span></div>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.06] text-[#0A2540]">
              Financial infrastructure to grow your revenue. <span className="text-slate-500 font-semibold">Accept payments, handle global treasury, and settle T+0—without 120-day freezes.</span>
            </h1>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a href="/onboard" className="px-6 py-3 rounded-lg bg-[#635BFF] text-white font-bold text-sm hover:bg-[#5248F5] inline-flex items-center gap-2">Get started ›</a>
              <a href="/console" className="px-6 py-3 rounded-lg bg-white border border-slate-200 text-[#0A2540] font-bold text-sm hover:bg-slate-50">Test Live Checkout & FX</a>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-6 gap-6 items-center text-center text-xs font-extrabold tracking-wider text-slate-400 uppercase">
            <span>VISA / MC</span><span>Apple Pay</span><span>Orange Money</span><span>Africell</span><span>M-Pesa</span><span>USDC / SEPA</span>
          </div>
        </div>
      </div>

      <div id="solutions" className="max-w-6xl mx-auto px-6 py-20 space-y-10">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight max-w-3xl text-[#0A2540]">
          Flexible solutions for every business model. <span className="text-slate-500 font-semibold">Grow your business with a comprehensive set of payments and financial tools—designed to work individually or together.</span>
        </h2>
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div><h3 className="text-xl font-bold">Accept and optimize payments globally — online, in person, and through agents</h3></div>
            <div className="grid sm:grid-cols-2 gap-4 items-end">
              <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-2 text-xs">
                <div className="text-center font-bold text-slate-500">Pay Sierra Star Bistro</div>
                <div className="text-center text-2xl font-extrabold">$24.50</div>
                <div className="flex justify-between pt-2 border-t border-slate-100"><span>Grilled Snapper</span><span>$22.00</span></div>
                <div className="flex justify-between text-emerald-600"><span>Zero-Freeze Shield</span><span>Included</span></div>
                <div className="flex justify-between font-bold pt-1 border-t border-slate-100"><span>Total</span><span>$24.50</span></div>
              </div>
              <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-2.5 text-xs">
                <div className="text-[11px] font-mono text-slate-400">checkout.sovereignpay.dev</div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="py-1.5 rounded bg-emerald-500 text-white text-center font-bold">Orange Money</div>
                  <div className="py-1.5 rounded bg-black text-white text-center font-bold">Apple Pay</div>
                </div>
                <div className="p-2 rounded border border-slate-200 text-slate-500">Card • M-Pesa • SEPA • USDC</div>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <h3 className="text-xl font-bold">Enable any billing model</h3>
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-3 text-xs">
              <div className="flex justify-between items-center"><span className="font-bold">Scale Plan</span><span className="text-slate-400">Billed monthly</span></div>
              <div className="text-slate-500">Usage meter • $0.01 per 1,000 units</div>
              <div className="h-2 rounded-full bg-gradient-to-r from-[#635BFF] via-pink-500 to-amber-400" />
              <div className="pt-2 border-t border-slate-100 flex justify-between font-bold"><span>30-Day Volume</span><span>1,775,040</span></div>
            </div>
          </div>
        </div>
        <div id="protection" className="grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <h3 className="text-xl font-bold">Stop fraud without stopping growth</h3>
            <div className="rounded-xl border border-slate-200 p-4 bg-slate-50 space-y-2 text-xs">
              <div className="flex justify-between font-mono text-[10px] text-emerald-700 font-bold"><span>RISK PROFILE COMPLETE</span><span>100%</span></div>
              <div className="h-1.5 rounded-full bg-emerald-500" />
              <div className="flex justify-between pt-2"><span>Pre-charge dispute shield</span><span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">Active</span></div>
              <div className="flex justify-between"><span>120-day bot freeze risk</span><span className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 font-bold">0.00%</span></div>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-4">
            <h3 className="text-xl font-bold">Issue multi-currency treasury cards</h3>
            <div className="h-44 rounded-xl bg-gradient-to-tr from-[#635BFF] via-fuchsia-500 to-amber-300 p-5 text-white flex flex-col justify-between shadow-md">
              <div className="font-mono text-xs font-bold">SOVEREIGN TREASURY</div>
              <div className="flex justify-between items-end"><span className="font-mono text-xs">•••• 4242</span><span className="font-extrabold text-lg">VISA</span></div>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-4">
            <h3 className="text-xl font-bold">Access borderless money movement with stablecoins & mobile money</h3>
            <div className="h-44 rounded-xl border border-slate-100 bg-gradient-to-b from-indigo-50/60 to-white p-4 flex flex-col items-center justify-center space-y-2">
              <span className="px-3 py-1 rounded-full bg-[#0A2540] text-white font-mono text-xs font-bold">$925.00 USDC • T+0</span>
              <span className="text-xs text-slate-500">1.25% Interbank FX • Instant Global Settlement</span>
            </div>
          </div>
        </div>

        <div id="connect" className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-10 grid lg:grid-cols-3 gap-8 items-center">
          <div className="space-y-4">
            <h3 className="text-2xl font-extrabold">Embed payments in your platform</h3>
            <p className="text-sm text-slate-600">Split payouts automatically across vendors, creators, and 200+ connected storefronts in North America, Europe, and Africa.</p>
            <a href="/enterprise" className="inline-flex items-center gap-2 text-xs font-bold text-[#635BFF]">Explore 200-App Key Factory →</a>
          </div>
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-sm overflow-auto">
            <div className="text-xs font-bold mb-3">Connected Accounts & Marketplace Splits</div>
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-100 text-slate-400"><tr><th className="py-2">Account</th><th>Country</th><th>Balance</th><th>Volume</th></tr></thead>
              <tbody>
                <tr className="border-b border-slate-50"><td className="py-2 font-semibold">Sierra Star Bistro</td><td>Sierra Leone</td><td className="text-emerald-700 font-mono">$14,290.00</td><td className="font-mono">$84,560.00</td></tr>
                <tr className="border-b border-slate-50"><td className="py-2 font-semibold">Vital Flow Commerce</td><td>United States</td><td className="text-emerald-700 font-mono">$8,348.00</td><td className="font-mono">$71,562.98</td></tr>
                <tr><td className="py-2 font-semibold">Lagos Express Hub</td><td>Nigeria</td><td className="text-emerald-700 font-mono">$29,400.00</td><td className="font-mono">$194,669.65</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-b from-[#0A2540] to-[#1E1B4B] text-white py-20 px-6">
        <div className="max-w-6xl mx-auto text-center space-y-12">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">The backbone of global commerce</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div><div className="text-3xl sm:text-4xl font-extrabold">195+</div><div className="text-xs text-slate-300 mt-1">countries & local payment rails supported</div></div>
            <div><div className="text-3xl sm:text-4xl font-extrabold">1.25%</div><div className="text-xs text-slate-300 mt-1">interbank FX spread (save 2.25% vs banks)</div></div>
            <div><div className="text-3xl sm:text-4xl font-extrabold">99.999%</div><div className="text-xs text-slate-300 mt-1">historical uptime on Cloudflare Edge</div></div>
            <div><div className="text-3xl sm:text-4xl font-extrabold">T+0</div><div className="text-xs text-slate-300 mt-1">instant USDC & mobile money settlement</div></div>
          </div>
        </div>
      </div>

      <div id="pricing" className="max-w-6xl mx-auto px-6 py-20 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-3xl font-extrabold">Transparent Interchange++ Pricing</h2>
          <p className="text-sm text-slate-600">Beat Stripe (2.9% + $0.30) and PayPal (3.49% + $0.49) from Day 1—plus 20 optional Risk & GTM Add-Ons.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: "Starter", price: "$0/mo", rate: "2.15% + $0.25", desc: "Zero 120-day freezes, 195 corridors, Payment Links & T+0 USDC payouts." },
            { name: "Growth", price: "$79/mo", rate: "1.75% + $0.25", desc: "Lower Interchange++ rate, Pre-Charge AI Fraud Shield & multi-currency treasury." },
            { name: "Scale", price: "$249/mo", rate: "1.45% + $0.25", desc: "Institutional volume pricing, dedicated human risk underwriter & white-label checkout." }
          ].map(t => (
            <div key={t.name} className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-4">
              <div>
                <div className="font-bold text-base">{t.name}</div>
                <div className="text-2xl font-extrabold text-[#635BFF] mt-1">{t.price} <span className="text-xs font-normal text-slate-500">({t.rate})</span></div>
                <p className="text-xs text-slate-600 mt-2">{t.desc}</p>
              </div>
              <a href="/onboard" className="w-full py-2.5 px-4 rounded-lg bg-[#635BFF] text-white text-center font-bold text-xs hover:bg-[#5248F5]">Start with {t.name} ›</a>
            </div>
          ))}
        </div>
      </div>

      <footer className="border-t border-slate-200 bg-slate-50 py-8 px-6 text-center text-xs text-slate-500">
        © 2026 SovereignPay Global Infrastructure • <a href="/console" className="text-[#635BFF] font-semibold">Checkout Console</a> • <a href="/dashboard" className="text-[#635BFF] font-semibold">Merchant Back Office</a> • <a href="/admin" className="text-[#635BFF] font-semibold">HQ Admin</a>
      </footer>
    </div>
  );
}
