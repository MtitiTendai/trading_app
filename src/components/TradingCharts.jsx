import React from "react";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Legend
} from "recharts";

export default function TradingCharts() {
  // Sample Portfolio Data
  const portfolioData = [
    { name: "Stocks", value: 40 },
    { name: "Crypto", value: 25 },
    { name: "Bonds", value: 20 },
    { name: "Cash", value: 15 },
  ];
  const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"];

  // Sample Market Trend Data
  const marketData = [
    { month: "Jan", price: 120 },
    { month: "Feb", price: 135 },
    { month: "Mar", price: 128 },
    { month: "Apr", price: 145 },
    { month: "May", price: 160 },
    { month: "Jun", price: 150 },
  ];

  return (
    <section className="py-16 bg-gray-900 font-sans">
      {/* Main Title */}
      <h2 className="text-4xl font-extrabold text-center mb-12 text-white tracking-wide">
        Trading Charts Preview
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
        
        {/* Portfolio Overview - Pie Chart */}
        <div className="bg-gray-800 rounded-2xl shadow-lg p-6 hover:shadow-2xl transition">
          <h3 className="text-2xl font-bold mb-6 text-blue-400">
            Portfolio Overview
          </h3>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={portfolioData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={120}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {portfolioData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Market Trends - Line Chart */}
        <div className="bg-gray-800 rounded-2xl shadow-lg p-6 hover:shadow-2xl transition">
          <h3 className="text-2xl font-bold mb-6 text-green-400">
            Market Trends
          </h3>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={marketData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                <XAxis dataKey="month" stroke="#ccc" />
                <YAxis stroke="#ccc" />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="price" stroke="#10b981" strokeWidth={3} dot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </section>
  );
}
