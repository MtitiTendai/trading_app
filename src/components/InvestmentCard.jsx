// src/components/InvestmentCard.jsx
import React from "react";

export default function InvestmentCard({ investment }) {
  // Determine status color dynamically
  const statusColor =
    investment.status === "Completed" ? "text-green-600" : "text-yellow-600";

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 transition-transform transform hover:scale-105 hover:bg-green-50 hover:shadow-2xl">
      <h2 className="text-xl font-semibold text-gray-800">Investment {investment.id}</h2>
      <p className="text-gray-500 mt-1">Amount: {investment.amount}</p>
      <p className={`mt-2 font-semibold ${statusColor}`}>Status: {investment.status}</p>
      <p className="mt-2 text-gray-600">Payout Date: {investment.payout}</p>
    </div>
  );
}
