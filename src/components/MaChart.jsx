import React, { useEffect, useState } from "react";
import axios from "axios";
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";

const MaChart = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/signals?days=7")
      .then(res => setData(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">BTC/USD - Moving Average Signals</h2>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data}>
          <XAxis dataKey="timestamp" tickFormatter={(v) => v.slice(5, 10)} />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="price" stroke="#8884d8" dot={false} name="Price" />
          <Line type="monotone" dataKey="SMA_Short" stroke="#82ca9d" dot={false} name="Short MA" />
          <Line type="monotone" dataKey="SMA_Long" stroke="#ff7300" dot={false} name="Long MA" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MaChart;
