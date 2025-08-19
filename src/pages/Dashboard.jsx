// src/pages/Dashboard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const handleDemoAccount = () => {
    // Set demo user info in localStorage (or context)
    const demoUser = {
      name: "Demo User",
      email: "demo@example.com",
      country: "Zimbabwe",
      phone: "+263 770 000 000",
      balance: 1000, // demo starting balance
      isDemo: true,
    };
    localStorage.setItem("demoUser", JSON.stringify(demoUser));

    // Navigate to Investments page
    navigate("/investments");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard</h1>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6 flex-1">
          <h2 className="text-2xl font-semibold mb-4">Welcome!</h2>
          <p className="text-gray-600 mb-6">
            Start exploring our investment platform with a demo account.
          </p>
          <button
            onClick={handleDemoAccount}
            className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Create Demo Account
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 flex-1">
          <h2 className="text-2xl font-semibold mb-4">Quick Stats</h2>
          <p className="text-gray-600">Your investments, referral bonuses, and more will appear here.</p>
          <img
            src="https://source.unsplash.com/400x250/?finance,bitcoin"
            alt="Finance"
            className="mt-4 rounded-lg"
          />
        </div>
      </div>
    </div>
  );
}
