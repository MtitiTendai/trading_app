import React from "react";

export default function Statistics() {
  const stats = [
    { label: "Active Users", value: "12,345", color: "text-yellow-400" },
    { label: "Total Investments", value: "$3.8M", color: "text-green-400" },
    { label: "Referral Bonuses Paid", value: "$42,000", color: "text-pink-400" },
  ];

  return (
    <section className="py-16 bg-gray-900/10 text-lime-950">
      <h2
        className="text-3xl font-extrabold text-center mb-12"
        style={{ fontFamily: "Arial, sans-serif" }}
      >
        Platform Statistics
      </h2>
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="p-8 bg-gray-800 rounded-lg shadow hover:shadow-xl transition transform hover:-translate-y-1"
          >
            <h3
              className={`text-5xl font-bold ${stat.color}`}
              style={{ fontFamily: "Arial, sans-serif" }}
            >
              {stat.value}
            </h3>
            <p className="mt-2 text-gray-300 font-semibold">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
