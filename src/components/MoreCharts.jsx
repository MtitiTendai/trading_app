import React from "react";

export default function MoreCharts() {
  const charts = [
    { title: "Top Performing Stocks", color: "text-yellow-400" },
    { title: "Sector Analysis", color: "text-green-400" },
    { title: "Weekly Gains", color: "text-pink-400" },
    { title: "Investment Breakdown", color: "text-indigo-400" },
  ];

  return (
    <section className="py-16 bg-gray-900 text-white">
      <h2
        className="text-3xl font-extrabold text-center mb-12"
        style={{ fontFamily: "Arial, sans-serif" }}
      >
        More Charts
      </h2>
      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-4 gap-8">
        {charts.map((chart, idx) => (
          <div
            key={idx}
            className="bg-gray-800 p-6 rounded-lg shadow hover:shadow-xl transition transform hover:-translate-y-1"
          >
            <h3
              className={`text-xl font-bold mb-4 ${chart.color}`}
              style={{ fontFamily: "Arial, sans-serif" }}
            >
              {chart.title}
            </h3>
            <div className="h-80 bg-gray-700 rounded-lg flex items-center justify-center text-white font-bold text-lg">
              Chart Placeholder
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
