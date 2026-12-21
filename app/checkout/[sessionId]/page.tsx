"use client";
export const runtime = "edge";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { ShieldCheck, CheckCircle2, Lock, Landmark, ArrowLeft } from "lucide-react";
const CT: Record<string, any> = {
  en: { dir: "ltr", payWith: "Select Payment Method", payNow: "Pay Now", paid: "Payment Settled & Verified", back: "Back to Treasury", secure: "Zero-Freeze Sovereign Multi-Rail Settlement" },
  fr: { dir: "ltr", payWith: "Choisir le Moyen de Paiement", payNow: "Payer Maintenant", paid: "Paiement Réglé", back: "Retour Trésorerie", secure: "Règlement Souverain Sans Blocage" },
  es: { dir: "ltr", payWith: "Seleccionar Método de Pago", payNow: "Pagar Ahora", paid: "Pago Liquidado", back: "Volver a Tesorería", secure: "Liquidación Soberana Sin Congelamientos" },
  ar: { dir: "rtl", payWith: "اختر وسيلة الدفع", payNow: "ادفع الآن", paid: "تمت التسوية بنجاح", back: "العودة للخزينة", secure: "تسوية سيادية بدون تجميد" },
  de: { dir: "ltr", payWith: "Zahlungsmethode wählen", payNow: "Jetzt bezahlen", paid: "Zahlung abgewickelt", back: "Zurück zum Treasury", secure: "Sichere Abwicklung ohne Sperre" },
  zh: { dir: "ltr", payWith: "选择本地支付方式", payNow: "立即安全支付", paid: "支付已结算并入账", back: "返回主权金库", secure: "主权多通道安全清算 • 拒绝120天冻结" },
};
export default function HostedCheckout() {
  const { sessionId } = useParams<{ sessionId: string }>();
  const [s, setS] = useState<any>(null);
  const [method, setMethod] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => { fetch("/api/v1/session/" + sessionId).then(r => r.json()).then(d => { if (d.session) { setS(d.session); setMethod(d.session.availableMethods?.[0] || "Card"); } }); }, [sessionId]);
  if (!s) return <div className="min-h-screen bg-slate-950 text-slate-400 flex items-center justify-center font-mono text-sm">Loading Sovereign Checkout...</div>;
  const t = CT[s.locale] || CT.en;
  const handlePay = async () => {
    setBusy(true);
    await fetch("/api/v1/settle", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ sessionId, externalRailRef: method.replace(/\s+/g, "_") + "_" + Date.now() }) });
    setS({ ...s, status: "settled" }); setBusy(false);
  };
  return (
    <div dir={t.dir} className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
      <div className="max-w-md w-full rounded-3xl bg-slate-900 border border-slate-800 p-7 shadow-2xl space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2 font-bold text-white"><Landmark className="w-5 h-5 text-amber-400" /> SovereignPay</div>
          <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400">{s.buyerCountry} • {s.locale.toUpperCase()}</span>
        </div>
        <div><div className="text-xs text-slate-400">{s.merchantName}</div><div className="text-4xl font-bold text-white mt-1">{(s.amountCents / 100).toLocaleString()} <span className="text-lg text-amber-400">{s.currency}</span></div></div>
        {s.status === "settled" ? (
          <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" /><div className="font-bold text-emerald-300">{t.paid}</div>
            <a href="/" className="inline-flex items-center gap-1.5 text-xs text-white underline"><ArrowLeft className="w-3.5 h-3.5" /> {t.back}</a>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="text-xs font-medium text-slate-300">{t.payWith}</div>
            <div className="grid gap-2">{(s.availableMethods || []).map((m: string) => (
              <button key={m} type="button" onClick={() => setMethod(m)} className={"p-3.5 rounded-xl border text-start text-sm font-medium transition " + (method === m ? "bg-amber-400/15 border-amber-400 text-white" : "bg-slate-950 border-slate-800 text-slate-300")}>{m}</button>
            ))}</div>
            <button onClick={handlePay} disabled={busy} className="w-full py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm flex items-center justify-center gap-2"><Lock className="w-4 h-4" /> {t.payNow} • {(s.amountCents / 100).toLocaleString()} {s.currency}</button>
          </div>
        )}
        <div className="text-[11px] text-slate-500 flex items-center justify-center gap-1.5 pt-2 border-t border-slate-800/60"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> {t.secure}</div>
      </div>
    </div>
  );
}
