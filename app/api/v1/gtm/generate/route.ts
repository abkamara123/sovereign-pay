import { NextResponse } from "next/server";
export const runtime = "edge";
export async function POST(req: Request) {
  const b = await req.json();
  const audience = String(b.audience || "Shopify & Amazon Store Owners");
  const lang = String(b.locale || "en");
  const siteUrl = String(b.siteUrl || "https://workers.dev");
  const trackUrl = siteUrl + "/?utm_source=sovereign_gtm&utm_medium=autonomous&utm_campaign=launch_2027&audience=" + encodeURIComponent(audience);
  const videoScript = `[HOOK 0-5s]: Did Stripe, PayPal, or Amazon Pay freeze your ${audience} payouts for 120 days?\n[BODY 5-35s]: Stop letting legacy algorithms hold your working capital hostage. SovereignPay gives ${audience} instant T+0 settlement, human-in-the-loop underwriting, zero US EIN barriers, and local rails across North America, Europe, South America, Asia, Middle East, and all 5 regions of Africa — at 2.15% + $0.25 (saving 45% vs incumbents).\n[CTA 35-45s]: Migrate your store in 5 minutes for 2027 at ${trackUrl}`;
  return NextResponse.json({
    ok: true, audience, locale: lang, onboardingLink: trackUrl,
    heygenPayload: { video_inputs: [{ character: { type: "avatar", avatar_id: "Angela-inblackskirt-20220820" }, voice: { type: "text", input_text: videoScript } }], dimension: { width: 1080, height: 1920 } },
    synthesiaPayload: { test: false, title: "SovereignPay 2027 Launch - " + audience, input: [{ scriptText: videoScript, avatar: "anna_costume1_cameraA", background: "modern_office" }] },
    programmaticAds: [
      { network: "Meta / Instagram / TikTok Spark Ads", target: audience, headline: "Escaped a 120-Day Stripe/PayPal Hold? Switch to SovereignPay", cta: "Onboard in 5 Mins", url: trackUrl },
      { network: "YouTube Shorts & Google Performance Max", target: audience + " + Cross-Border Sellers", headline: "Accept Payments Globally Without a US EIN — T+0 Settlement", cta: "Start Free Migration", url: trackUrl },
      { network: "LinkedIn & X (Twitter) B2B Programmatic", target: "E-Commerce Founders & CFOs", headline: "2.15% Interchange++ • 1.25% FX • Zero Algorithmic Freezes", cta: "Calculate Savings", url: trackUrl }
    ],
    top10SocialDistribution: ["TikTok", "YouTube Shorts", "Instagram Reels", "X (Twitter)", "LinkedIn", "Facebook", "Reddit (r/shopify & r/ecommerce)", "Pinterest", "Threads", "WhatsApp / Telegram Merchant Channels"].map(platform => ({ platform, status: "READY_24_7_DISPATCH", postCopy: `🚀 2027 Launch Alert for ${audience}: Never suffer another 120-day Stripe or PayPal freeze. Accept local payments across 195+ countries + instant USDC with T+0 payouts. Onboard now 👉 ${trackUrl}` }))
  });
}
