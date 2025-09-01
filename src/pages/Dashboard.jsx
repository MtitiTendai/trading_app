// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [dashboardData, setDashboardData] = useState({
    balance: 0,
    investments: 0,
    referralBonus: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch user profile
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token"); // JWT from login
        if (!token) {
          navigate("/login");
          return;
        }

        const res = await axios.get("http://localhost:5000/api/me", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setUser(res.data);

        // Mock dashboard stats for now
        setDashboardData({
          balance: 1000, // later: fetch real balance
          investments: 2, // number of investments
          referralBonus: 50, // total referral bonuses
        });

        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch user data. Please login again.");
        setLoading(false);
      }
    };

    fetchUser();
  }, [navigate]);

  const handleDemoAccount = () => {
    const demoUser = {
      name: "Demo User",
      email: "demo@example.com",
      country: "Zimbabwe",
      phone: "+263 770 000 000",
      balance: 1000,
      isDemo: true,
    };
    localStorage.setItem("demoUser", JSON.stringify(demoUser));
    navigate("/investments");
  };

  if (loading) return <p className="p-6">Loading dashboard...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Welcome, {user.username}!
      </h1>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Demo Account */}
        <div className="bg-white rounded-xl shadow-lg p-6 flex-1">
          <h2 className="text-2xl font-semibold mb-4">Demo Account</h2>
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

        {/* Dashboard Stats */}
        <div className="bg-white rounded-xl shadow-lg p-6 flex-1">
          <h2 className="text-2xl font-semibold mb-4">Your Stats</h2>
          <div className="space-y-3">
            <p>
              <strong>Balance:</strong> ${dashboardData.balance.toLocaleString()}
            </p>
            <p>
              <strong>Investments:</strong> {dashboardData.investments}
            </p>
            <p>
              <strong>Referral Bonuses:</strong> ${dashboardData.referralBonus.toLocaleString()}
            </p>
          </div>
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
