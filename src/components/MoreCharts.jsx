import React from "react";

export default function MoreCharts() {
  const charts = [
    { title: "Top Performing Stocks" },
    { title: "Sector Analysis" },
    { title: "Weekly Gains" },
    { title: "Investment Breakdown" },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-12">More Charts</h2>
      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-4 gap-8">
        {charts.map((chart, idx) => (
          <div
            key={idx}
            className="bg-white p-6 rounded-lg shadow hover:shadow-xl transition transform hover:-translate-y-1"
          >
            <h3 className="text-xl font-semibold mb-4">{chart.title}</h3>
            <div className="h-48 bg-gray-200 rounded-lg flex items-center justify-center">
              Chart Placeholder
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
