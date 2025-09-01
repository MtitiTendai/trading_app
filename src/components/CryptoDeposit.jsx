import React, { useState, useEffect } from "react";
import { createCryptoInvoice, getCryptoStatus } from "../services/cryptoService";
import QRCode from "react-qr-code";
import { CopyToClipboard } from "react-copy-to-clipboard";

export default function CryptoDeposit({ userId, defaultAmount = 500 }) {
  const [amount, setAmount] = useState(defaultAmount);
  const [currency, setCurrency] = useState("btc");
  const [method, setMethod] = useState("crypto"); // crypto, paypal, skrill, applepay, googlepay
  const [loading, setLoading] = useState(false);
  const [invoiceId, setInvoiceId] = useState("");
  const [status, setStatus] = useState("");
  const [checkout, setCheckout] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleCreateCrypto = async () => {
    setLoading(true);
    setStatus("");
    setInvoiceId("");
    setCheckout(null);
    try {
      const data = await createCryptoInvoice({
        userId,
        amount: Number(amount),
        payCurrency: currency,
        fiatCurrency: "ZAR",
      });
      setInvoiceId(data.invoiceId);
      setCheckout(data); // { address, amountToPay, expireAt, checkoutUrl }
      setStatus("waiting");
    } catch (e) {
      alert(e.message);
    } finally {
      setLoading(false);
    }
  };

  // Poll status only for crypto
  useEffect(() => {
    if (!invoiceId || method !== "crypto") return;
    const t = setInterval(async () => {
      try {
        const s = await getCryptoStatus(invoiceId);
        const st = s.invoice_status || s.payment_status || s.status || "waiting";
        setStatus(st);
        if (["confirmed", "finished", "failed", "expired"].includes(st.toLowerCase())) {
          clearInterval(t);
        }
      } catch {}
    }, 6000);
    return () => clearInterval(t);
  }, [invoiceId, method]);

  // ---- UI ----
  return (
    <div className="mt-6 p-8 bg-gradient-to-br from-blue-900 to-indigo-800 text-white rounded-2xl shadow-2xl mb-10">
      <h3 className="text-2xl font-bold mb-6 text-center">Deposit Funds</h3>

      {/* Payment Method Switch */}
      <div className="flex flex-wrap justify-center gap-3 mb-6">
        <button
          onClick={() => setMethod("crypto")}
          className={`px-4 py-2 rounded-lg font-semibold ${
            method === "crypto" ? "bg-yellow-500 text-black" : "bg-gray-700"
          }`}
        >
          Crypto (BTC/USDT)
        </button>
        <button
          onClick={() => setMethod("paypal")}
          className={`px-4 py-2 rounded-lg font-semibold ${
            method === "paypal" ? "bg-blue-500" : "bg-gray-700"
          }`}
        >
          PayPal
        </button>
        <button
          onClick={() => setMethod("skrill")}
          className={`px-4 py-2 rounded-lg font-semibold ${
            method === "skrill" ? "bg-purple-600" : "bg-gray-700"
          }`}
        >
          Skrill
        </button>
        <button
          onClick={() => setMethod("applepay")}
          className={`px-4 py-2 rounded-lg font-semibold ${
            method === "applepay" ? "bg-black text-white" : "bg-gray-700"
          }`}
        >
           Apple Pay
        </button>
        <button
          onClick={() => setMethod("googlepay")}
          className={`px-4 py-2 rounded-lg font-semibold ${
            method === "googlepay" ? "bg-green-600" : "bg-gray-700"
          }`}
        >
          Google Pay
        </button>
      </div>

      {/* Input for amount */}
      <div className="flex justify-center mb-6">
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="px-4 py-2 rounded bg-gray-900 border border-gray-600 text-center"
          min="50"
        />
      </div>

      {/* ---- CRYPTO UI ---- */}
      {method === "crypto" && (
        <>
          <div className="flex justify-center mb-4">
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="px-4 py-2 rounded bg-gray-900 border border-gray-600"
            >
              <option value="btc">Bitcoin (BTC)</option>
              <option value="usdttrc20">USDT (TRC20)</option>
            </select>
          </div>
          <div className="flex justify-center">
            <button
              onClick={handleCreateCrypto}
              disabled={loading}
              className="px-6 py-3 rounded-xl bg-yellow-400 text-black font-bold hover:bg-yellow-300 disabled:opacity-60"
            >
              {loading ? "Creating…" : "Generate Crypto Invoice"}
            </button>
          </div>

          {checkout && (
            <div className="mt-8 bg-gray-900 p-6 rounded-xl shadow-xl">
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-lg font-semibold">
                  Pay with {currency.toUpperCase()}
                </h4>
                <span
                  className={`px-3 py-1 rounded-full text-sm ${
                    status === "waiting"
                      ? "bg-yellow-600"
                      : status === "confirmed"
                      ? "bg-green-600"
                      : status === "failed" || status === "expired"
                      ? "bg-red-600"
                      : "bg-gray-600"
                  }`}
                >
                  {status.toUpperCase()}
                </span>
              </div>
              <div className="flex flex-col items-center space-y-3">
                <QRCode
                  value={checkout.address || checkout.checkoutUrl}
                  size={180}
                  fgColor="#000000"
                  bgColor="#ffffff"
                />
                <div className="text-sm">
                  Amount: <span className="font-bold">{checkout.amountToPay}</span>{" "}
                  {currency.toUpperCase()}
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="truncate">{checkout.address}</span>
                  <CopyToClipboard
                    text={checkout.address}
                    onCopy={() => setCopied(true)}
                  >
                    <button className="px-3 py-1 bg-gray-700 rounded text-xs">
                      {copied ? "Copied!" : "Copy"}
                    </button>
                  </CopyToClipboard>
                </div>
              </div>
              {checkout.expireAt && (
                <div className="text-xs text-gray-400 text-center mt-3">
                  Expires at: {new Date(checkout.expireAt).toLocaleString()}
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* ---- OTHER METHODS ---- */}
      {method === "paypal" && (
        <div className="p-8 bg-blue-900 rounded-xl text-center shadow-xl">
          <h4 className="text-xl font-bold mb-3">Pay with PayPal</h4>
          <button className="px-6 py-3 bg-blue-500 rounded-xl font-bold hover:bg-blue-400">
            Continue with PayPal
          </button>
        </div>
      )}

      {method === "skrill" && (
        <div className="p-8 bg-purple-900 rounded-xl text-center shadow-xl">
          <h4 className="text-xl font-bold mb-3">Pay with Skrill</h4>
          <button className="px-6 py-3 bg-purple-600 rounded-xl font-bold hover:bg-purple-500">
            Continue with Skrill
          </button>
        </div>
      )}

      {method === "applepay" && (
        <div className="p-8 bg-black rounded-xl text-center shadow-xl">
          <h4 className="text-xl font-bold mb-3">Pay with Apple Pay</h4>
          <button className="px-6 py-3 bg-white text-black rounded-xl font-bold hover:bg-gray-200">
             Apple Pay
          </button>
        </div>
      )}

      {method === "googlepay" && (
        <div className="p-8 bg-green-900 rounded-xl text-center shadow-xl">
          <h4 className="text-xl font-bold mb-3">Pay with Google Pay</h4>
          <button className="px-6 py-3 bg-green-600 rounded-xl font-bold hover:bg-green-500">
            Google Pay
          </button>
        </div>
      )}
    </div>
  );
}
