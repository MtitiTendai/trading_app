import React from "react";
import { FaLightbulb } from "react-icons/fa";

export default function TradingTips() {
  const tips = [
    "Diversify your portfolio to reduce risk.",
    "Monitor market trends daily.",
    "Set stop-loss limits for each investment.",
    "Invest only what you can afford to lose."
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-indigo-50 to-indigo-100">
      <h2 className="text-3xl font-bold text-center mb-12">Trading Tips</h2>
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
        {tips.map((tip, idx) => (
          <div
            key={idx}
            className="flex items-start gap-4 bg-white rounded-lg p-6 shadow hover:shadow-lg transition transform hover:-translate-y-1"
          >
            <FaLightbulb className="text-yellow-400 text-2xl mt-1" />
            <p className="text-gray-700">{tip}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
