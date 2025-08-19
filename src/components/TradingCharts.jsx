import React from "react";

export default function TradingCharts() {
  return (
    <section className="py-16 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-12">Trading Charts Preview</h2>
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-4">Portfolio Overview</h3>
          <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center">
            Chart Placeholder
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-4">Market Trends</h3>
          <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center">
            Chart Placeholder
          </div>
        </div>
      </div>
    </section>
  );
}
