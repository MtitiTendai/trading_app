// src/components/ReferralCard.jsx
import React from "react";

export default function ReferralCard({ referral }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 transition-transform transform hover:scale-105 hover:bg-green-50 hover:shadow-2xl">
      <h2 className="text-xl font-semibold text-gray-800">{referral.name}</h2>
      <p className="text-gray-500">{referral.email}</p>
      <p className="mt-2 text-gray-600">
        <span className="font-medium">Referred On:</span> {referral.date}
      </p>
      <p className="mt-2 text-green-600 font-semibold">Bonus: {referral.bonus}</p>
    </div>
  );
}
