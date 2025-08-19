// src/components/Chart.jsx
import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Example props: data = [{ date: '2025-08-01', value: 100 }, ...]
export default function Chart({ data, title, color = "#4ade80" }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-4 transition-transform transform hover:scale-105 hover:shadow-2xl">
      <h2 className="text-xl font-semibold text-gray-800 mb-2">{title}</h2>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="date" stroke="#4b5563" />
          <YAxis stroke="#4b5563" />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={3}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
