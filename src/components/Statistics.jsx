import React from "react";

export default function Statistics() {
  const stats = [
    { label: "Active Users", value: "12,345" },
    { label: "Total Investments", value: "$3.8M" },
    { label: "Referral Bonuses Paid", value: "$42,000" },
  ];

  return (
    <section className="py-16 bg-white">
      <h2 className="text-3xl font-bold text-center mb-12">Platform Statistics</h2>
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center">
        {stats.map((stat, idx) => (
          <div key={idx} className="p-6 bg-gray-100 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-4xl font-bold text-indigo-600">{stat.value}</h3>
            <p className="mt-2 text-gray-700">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
