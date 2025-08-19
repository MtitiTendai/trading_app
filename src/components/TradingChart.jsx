// src/components/TradingChart.jsx
import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

/*
  Props:
    - data: [{ date: '2025-08-17', price: 5000, volume: 1200 }, ...]
    - title: Chart title
    - colors: { price: "#34d399", volume: "#60a5fa" } optional
*/

export default function TradingChart({ data, title, colors }) {
  const chartColors = colors || { price: "#34d399", volume: "#60a5fa" };

  return (
    <div className="bg-white rounded-xl shadow-lg p-4 transition-transform transform hover:scale-105 hover:shadow-2xl">
      <h2 className="text-xl font-semibold text-gray-800 mb-2">{title}</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="date" stroke="#4b5563" />
          <YAxis stroke="#4b5563" />
          <Tooltip
            contentStyle={{ backgroundColor: "#1f2937", borderRadius: "8px", color: "#f9fafb" }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="price"
            stroke={chartColors.price}
            strokeWidth={3}
            activeDot={{ r: 6 }}
            name="Price"
          />
          {data[0]?.volume && (
            <Line
              type="monotone"
              dataKey="volume"
              stroke={chartColors.volume}
              strokeWidth={2}
              name="Volume"
            />
          )}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
