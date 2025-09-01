// src/pages/Deposit.jsx
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Banknote } from "lucide-react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements, PaymentRequestButtonElement } from "@stripe/react-stripe-js";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import CoinbaseCommerceButton from "react-coinbase-commerce";

// Stripe Publishable Key
const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY || "");

// Stripe Checkout Form
const CheckoutForm = ({ amount, onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    const cardElement = elements.getElement(CardElement);

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card: cardElement,
    });

    if (error) {
      alert(error.message);
    } else {
      try {
        await fetch(`${process.env.REACT_APP_API_URL}/api/deposit`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ amount, method: "stripe", paymentId: paymentMethod.id }),
        });
        alert("Payment successful!");
        onSuccess();
      } catch (err) {
        console.error(err);
        alert("Payment failed. Please try again.");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <CardElement className="p-3 border rounded-lg" />
      <button
        type="submit"
        disabled={!stripe}
        className="w-full bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 transition"
      >
        Pay R{amount || 0}
      </button>
    </form>
  );
};

// Stripe PaymentRequestButton Wrapper for Apple/Google Pay with fallback
const PaymentRequestButton = ({ amount, onSuccess }) => {
  const stripe = useStripe();
  const [paymentRequest, setPaymentRequest] = useState(null);
  const [canPay, setCanPay] = useState(false);

  useEffect(() => {
    if (!stripe || !amount) return;

    const pr = stripe.paymentRequest({
      country: "US",
      currency: "usd",
      total: { label: "Deposit Amount", amount: Math.round(amount * 100) },
      requestPayerName: true,
      requestPayerEmail: true,
    });

    pr.on("paymentmethod", async (ev) => {
      try {
        const res = await fetch(`${process.env.REACT_APP_API_URL}/api/deposit`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ amount, method: "stripe", paymentId: ev.paymentMethod.id }),
        });
        if (res.ok) {
          ev.complete("success");
          alert("Payment successful!");
          onSuccess();
        } else {
          ev.complete("fail");
          alert("Payment failed. Please try another method.");
        }
      } catch (err) {
        ev.complete("fail");
        console.error(err);
        alert("Payment failed due to a network error.");
      }
    });

    pr.canMakePayment().then((result) => {
      if (result) {
        setPaymentRequest(pr);
        setCanPay(true);
      } else {
        setCanPay(false);
      }
    });
  }, [stripe, amount, onSuccess]);

  if (!stripe) return null;

  return canPay ? (
    <PaymentRequestButtonElement options={{ paymentRequest }} />
  ) : (
    <div className="text-center p-4 bg-yellow-100 border border-yellow-300 rounded-xl mb-4">
      <p className="text-sm text-yellow-800">
        Apple Pay / Google Pay is not supported on this device/browser.
      </p>
      <p className="text-sm mt-2">Please use Credit Card or another payment method.</p>
    </div>
  );
};

// Deposit Component
const Deposit = () => {
  const [amount, setAmount] = useState("");
  const [step, setStep] = useState(1);
  const [investorProof, setInvestorProof] = useState(null);
  const [adminProof, setAdminProof] = useState(null);
  const [status, setStatus] = useState("idle");
  const [paymentMethod, setPaymentMethod] = useState("stripe");

  const investorAmount = amount ? (amount * 0.9).toFixed(2) : 0;
  const adminAmount = amount ? (amount * 0.1).toFixed(2) : 0;

  const handleNext = () => {
    if (step === 1 && (amount < 300 || amount > 20000)) {
      alert("Amount must be between R300 and R20,000");
      return;
    }
    setStep(step + 1);
  };

  const handleFileUpload = (e, type) => {
    const file = e.target.files[0];
    if (file && !file.name.endsWith(".pdf")) {
      alert("Only PDF/ATM slip uploads allowed");
      return;
    }
    if (type === "investor") setInvestorProof(file);
    if (type === "admin") setAdminProof(file);
  };

  const handleDepositSuccess = () => {
    setStatus("pending");
    setStep(4);
  };

  const handleSubmit = () => {
    if (!investorProof || !adminProof) {
      alert("Please upload both proofs of payment");
      return;
    }
    setStatus("pending");
    setStep(4);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 to-slate-200 flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white shadow-2xl rounded-2xl w-full max-w-2xl p-8"
      >
        <h1 className="text-2xl font-bold text-center mb-6">💸 Deposit Funds</h1>

        {/* Step Progress */}
        <div className="flex justify-between mb-8">
          {["Amount", "Payment Details", "Upload Proofs", "Status"].map((label, index) => (
            <div key={index} className="flex flex-col items-center">
              <div
                className={`w-8 h-8 flex items-center justify-center rounded-full text-white text-sm font-bold ${
                  step > index + 1
                    ? "bg-green-500"
                    : step === index + 1
                    ? "bg-blue-600"
                    : "bg-gray-400"
                }`}
              >
                {step > index + 1 ? <CheckCircle className="w-4 h-4" /> : index + 1}
              </div>
              <p className="text-xs mt-2">{label}</p>
            </div>
          ))}
        </div>

        {/* Step 1: Amount */}
        {step === 1 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <label className="block text-gray-700 mb-2 font-medium">
              Enter Amount (R300 - R20,000)
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Enter amount"
            />
            <button
              onClick={handleNext}
              className="mt-6 w-full bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 transition"
            >
              Next
            </button>
          </motion.div>
        )}

        {/* Step 2: Payment Details */}
        {step === 2 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Banknote className="w-5 h-5 text-green-600" /> Payment Allocation
            </h2>
            <div className="bg-slate-50 p-4 rounded-xl border mb-4">
              <p className="font-medium">Pay Investor: R{investorAmount}</p>
              <p className="text-sm text-gray-500">Bank Acc: 123 456 789</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border mb-4">
              <p className="font-medium">Pay Admin (10% Fee): R{adminAmount}</p>
              <p className="text-sm text-gray-500">Bank Acc: 987 654 321</p>
            </div>

            <label className="block mt-4 font-medium mb-2">Select Payment Method:</label>
            <select
              className="w-full p-2 rounded border mb-4"
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
            >
              <option value="stripe">Credit Card (Stripe)</option>
              <option value="paypal">PayPal</option>
              <option value="coinbase">Crypto (Coinbase)</option>
              <option value="applepay">Apple Pay</option>
              <option value="googlepay">Google Pay</option>
              <option value="skrill">Skrill</option>
            </select>

            <button
              onClick={handleNext}
              className="mt-2 w-full bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 transition"
            >
              Continue
            </button>
          </motion.div>
        )}

        {/* Step 3: Payment Method Integration */}
        {step === 3 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {paymentMethod === "stripe" && (
              <Elements stripe={stripePromise}>
                <CheckoutForm amount={amount} onSuccess={handleDepositSuccess} />
              </Elements>
            )}

            {paymentMethod === "paypal" && (
              <PayPalScriptProvider options={{ "client-id": process.env.REACT_APP_PAYPAL_CLIENT_ID }}>
                <PayPalButtons
                  createOrder={(data, actions) =>
                    actions.order.create({
                      purchase_units: [{ amount: { value: amount } }],
                    })
                  }
                  onApprove={async (data, actions) => {
                    const details = await actions.order.capture();
                    await fetch(`${process.env.REACT_APP_API_URL}/api/deposit`, {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ amount, method: "paypal", paymentId: details.id }),
                    });
                    alert("Payment successful via PayPal!");
                    handleDepositSuccess();
                  }}
                />
              </PayPalScriptProvider>
            )}

            {paymentMethod === "coinbase" && (
              <CoinbaseCommerceButton
                checkoutId={process.env.REACT_APP_COINBASE_CHECKOUT_ID}
                onChargeSuccess={handleDepositSuccess}
                onChargeError={() => alert("Crypto Payment Failed")}
              />
            )}

            {/* Apple Pay / Google Pay with fallback */}
            {(paymentMethod === "applepay" || paymentMethod === "googlepay") && (
              <Elements stripe={stripePromise}>
                <PaymentRequestButton amount={amount} onSuccess={handleDepositSuccess} />
              </Elements>
            )}

            {paymentMethod === "skrill" && (
              <button
                className="w-full bg-purple-600 text-white p-3 rounded-xl hover:bg-purple-700 transition"
                onClick={() => alert("Redirect to Skrill payment page (backend integration needed)")}
              >
                Pay with Skrill
              </button>
            )}
          </motion.div>
        )}

        {/* Step 4: Upload Proofs */}
        {step === 4 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <label className="block text-gray-700 font-medium mb-2">
              Upload Investor Proof (PDF/ATM slip)
            </label>
            <input
              type="file"
              accept=".pdf"
              onChange={(e) => handleFileUpload(e, "investor")}
              className="mb-4"
            />

            <label className="block text-gray-700 font-medium mb-2">
              Upload Admin Proof (PDF/ATM slip)
            </label>
            <input
              type="file"
              accept=".pdf"
              onChange={(e) => handleFileUpload(e, "admin")}
              className="mb-6"
            />

            <button
              onClick={handleSubmit}
              className="w-full bg-green-600 text-white p-3 rounded-xl hover:bg-green-700 transition"
            >
              Submit Proofs
            </button>
          </motion.div>
        )}

        {/* Step 5: Status */}
        {step === 5 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
            {status === "pending" && (
              <div>
                <CheckCircle className="w-12 h-12 mx-auto text-yellow-500 mb-4 animate-bounce" />
                <p className="text-lg font-semibold">Your deposit is pending approval</p>
                <p className="text-gray-500 mt-2">
                  Please wait while investor and admin verify your payments.
                </p>
              </div>
            )}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default Deposit;
