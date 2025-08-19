// src/pages/Investments.jsx
import React, { useState, useEffect } from "react";

export default function Investments() {
  const [investments, setInvestments] = useState([]);
  const [demoUser, setDemoUser] = useState(null);

  useEffect(() => {
    // Check if demo account exists
    const demo = localStorage.getItem("demoUser");
    if (demo) {
      const demoData = JSON.parse(demo);
      setDemoUser(demoData);

      // Preload demo investments
      setInvestments([
        { id: 1, name: "Bitcoin Demo", amount: 250, status: "active" },
        { id: 2, name: "Ethereum Demo", amount: 150, status: "pending" },
        { id: 3, name: "Ripple Demo", amount: 100, status: "completed" },
      ]);
    } else {
      // TODO: Fetch real user investments from API
      setInvestments([]);
    }
  }, []);

  const handleNewInvestment = () => {
    if (demoUser) {
      const newInvestment = {
        id: investments.length + 1,
        name: "New Demo Investment",
        amount: 50,
        status: "pending",
      };
      setInvestments([newInvestment, ...investments]);
    } else {
      // Navigate to make real investment page or show form
      alert("Redirect to Make Investment form");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Investments</h1>

      {demoUser && (
        <div className="mb-6 bg-yellow-100 border-l-4 border-yellow-400 text-yellow-700 p-4 rounded-lg shadow">
          <p className="font-semibold">Demo Account Active</p>
          <p>Balance: ${demoUser.balance}</p>
        </div>
      )}

      <button
        onClick={handleNewInvestment}
        className="mb-6 px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600"
      >
        {demoUser ? "Add Demo Investment" : "Make New Investment"}
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {investments.map((inv) => (
          <div
            key={inv.id}
            className="bg-white rounded-xl shadow-lg p-4 hover:shadow-2xl transition"
          >
            <h2 className="text-xl font-semibold mb-2">{inv.name}</h2>
            <p className="text-gray-600 mb-1">Amount: ${inv.amount}</p>
            <p
              className={`font-semibold ${
                inv.status === "active"
                  ? "text-green-500"
                  : inv.status === "pending"
                  ? "text-yellow-500"
                  : "text-gray-500"
              }`}
            >
              Status: {inv.status}
            </p>
          </div>
        ))}
      </div>

      {!demoUser && investments.length === 0 && (
        <p className="mt-6 text-gray-500">You have no investments yet.</p>
      )}
    </div>
  );
}
