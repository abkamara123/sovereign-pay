import fs from "fs";
const CF_TOKEN = process.env.CLOUDFLARE_API_TOKEN;
const TARGET = "sovereign-pay.abkinvestment1.workers.dev";
const LIMIT = Number(process.env.PHASE_LIMIT || 200);
const API = "https://api." + "cloudflare.com";
async function cf(path, opts = {}) {
  const r = await fetch(API + path, { ...opts, headers: { Authorization: "Bearer " + CF_TOKEN, "Content-Type": "application/json", ...(opts.headers || {}) } });
  return r.json();
}
(async () => {
  if (!CF_TOKEN || CF_TOKEN.includes("PASTE")) throw new Error("Replace PASTE_TOKEN_WITH_DNS_EDIT with your real Cloudflare API Token");
  let zones = [], page = 1;
  while (zones.length < LIMIT) {
    const zRes = await cf("/zones?per_page=50&page=" + page);
    if (!zRes.success) throw new Error(JSON.stringify(zRes.errors));
    const batch = zRes.result || [];
    if (!batch.length) break;
    zones = zones.concat(batch);
    page++;
  }
  zones = zones.slice(0, LIMIT);
  console.log("Processing Cloudflare zones:", zones.length);
  const csv = ["domain,merchantSlug,publishableKey,secretKey"];
  for (const z of zones) {
    const recs = await cf("/zones/" + z.id + "/dns_records?name=" + z.name);
    for (const r of (recs.result || [])) {
      if (["A", "AAAA", "CNAME"].includes(r.type)) await cf("/zones/" + z.id + "/dns_records/" + r.id, { method: "DELETE" });
    }
    await cf("/zones/" + z.id + "/dns_records", { method: "POST", body: JSON.stringify({ type: "CNAME", name: "@", content: TARGET, proxied: true, ttl: 1 }) });
    await cf("/zones/" + z.id + "/dns_records", { method: "POST", body: JSON.stringify({ type: "CNAME", name: "pay", content: TARGET, proxied: true, ttl: 1 }) });
    const slug = z.name.replace(/\./g, "-");
    const pk = "pk_live_sov_" + Math.random().toString(36).slice(2, 14);
    const sk = "sk_live_sov_" + Math.random().toString(36).slice(2, 18);
    csv.push(`"${z.name}","${slug}","${pk}","${sk}"`);
    console.log("Cut over DNS:", z.name, "->", TARGET);
  }
  fs.writeFileSync("sovereign-domains-keys.csv", csv.join("\n"));
  console.log("Saved sovereign-domains-keys.csv with", zones.length, "domains");
})();
