window.SovereignPay = {
  checkout: async function(opts) {
    const base = opts.baseUrl || window.location.origin;
    const res = await fetch(base + "/api/v1/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ merchantSlug: opts.merchantSlug, amountCents: opts.amountCents, currency: opts.currency || "USD", buyerCountry: opts.country || "US", locale: opts.locale || "en" }) });
    const data = await res.json();
    if (data.sessionId) window.location.href = base + "/checkout/" + data.sessionId;
    return data;
  }
};
