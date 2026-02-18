import React, { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';

const ExpenseChart = ({ expenses }) => {
  const [mode, setMode] = useState('daily');

  const formatLabel = (date) => {
    const d = new Date(date);
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yyyy = d.getFullYear();
    return `${dd}/${mm}/${yyyy}`;
  };

  const formatData = () => {
  const map = {};

  expenses.forEach((e) => {
    const d = new Date(e.date);
    let key;

    if (mode === 'daily') {
      key = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    } else if (mode === 'monthly') {
      key = new Date(d.getFullYear(), d.getMonth(), 1).getTime();
    } else {
      key = new Date(d.getFullYear(), 0, 1).getTime();
    }

    map[key] = (map[key] || 0) + e.amount / 100;
  });

  return Object.entries(map)
    .map(([timestamp, amount]) => {
      const date = new Date(Number(timestamp));

      let label;
      if (mode === 'daily') {
        const dd = String(date.getDate()).padStart(2, '0');
        const mm = String(date.getMonth() + 1).padStart(2, '0');
        const yyyy = date.getFullYear();
        label = `${dd}/${mm}/${yyyy}`;
      } else if (mode === 'monthly') {
        label = `${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()}`;
      } else {
        label = `${date.getFullYear()}`;
      }

      return { timestamp: Number(timestamp), label, amount };
    })
    .sort((a, b) => a.timestamp - b.timestamp)   // ✅ ASCENDING ORDER
    .map(({ label, amount }) => ({ label, amount }));
};


  return (
    <div className="bg-gray-900 border border-gray-800 p-6 rounded-3xl shadow-xl">
      
      {/* Heading */}
      <div className="mb-6 text-center">
        <h3 className="text-2xl font-extrabold text-indigo-400">
          Spending Overview
        </h3>
        <p className="text-sm text-gray-400 mt-1">
          Visual breakdown of your expenses
        </p>
      </div>

      {/* Toggle Buttons */}
      <div className="flex justify-center gap-3 mb-6">
        {['daily', 'monthly', 'yearly'].map((t) => (
          <button
            key={t}
            onClick={() => setMode(t)}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300
              ${
                mode === t
                  ? 'bg-indigo-600 text-white shadow-lg scale-105'
                  : 'bg-gray-300 text-gray-400 hover:bg-gray-400 hover:text-white'
              }`}
          >
            {t === 'daily' && 'Daily'}
            {t === 'monthly' && 'Monthly'}
            {t === 'yearly' && 'Yearly'}
          </button>
        ))}
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={formatData()}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
          <XAxis
            dataKey="label"
            tick={{ fill: '#9ca3af', fontSize: 12 }}
          />
          <YAxis
            tick={{ fill: '#9ca3af', fontSize: 12 }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#111827',
              border: '1px solid #374151',
              borderRadius: '12px',
              color: '#e5e7eb',
            }}
            formatter={(value) => [`₹${value.toFixed(2)}`, 'Amount']}
          />
          <Line
            type="monotone"
            dataKey="amount"
            stroke="#6366f1"
            strokeWidth={3}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ExpenseChart;
