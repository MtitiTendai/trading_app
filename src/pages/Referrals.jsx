// src/pages/Referral.jsx
import React from "react";

export default function Referral() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Referral Program</h1>

      <div className="bg-white rounded-xl shadow-lg p-6 max-w-2xl mx-auto text-center">
        <img
          src="https://source.unsplash.com/400x200/?referral"
          alt="Referral"
          className="rounded-lg mx-auto mb-6"
        />
        <p className="text-gray-600 mb-4">
          Share your referral link with friends and earn <span className="font-semibold text-green-600">10% bonus</span> on their investments.
        </p>
        <input
          type="text"
          value="https://myapp.com/referral/12345"
          readOnly
          className="w-full px-4 py-2 border rounded-lg text-gray-700"
        />
        <button className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500">
          Copy Link
        </button>
      </div>
    </div>
  );
}
