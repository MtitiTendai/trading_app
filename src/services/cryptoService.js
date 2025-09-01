export async function createCryptoInvoice({ userId, amount, payCurrency, fiatCurrency = "ZAR" }) {
  const res = await fetch("/api/crypto/invoice", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, amount, payCurrency, fiatCurrency })
  });
  if (!res.ok) throw new Error("Failed to create crypto invoice");
  return res.json(); // { invoiceId, checkoutUrl, payCurrency }
}

export async function getCryptoStatus(invoiceId) {
  const res = await fetch(`/api/crypto/status/${invoiceId}`);
  if (!res.ok) throw new Error("Failed to fetch status");
  return res.json();
}
