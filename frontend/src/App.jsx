import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import ExpenseChart from './components/ExpenseChart';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchExpenses = async () => {
    setLoading(true);
    const res = await axios.get(
      `${import.meta.env.VITE_API_URL}/expenses?sort=date_desc`
    );
    setExpenses(res.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const totalFormatted = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(total / 100);

  return (
    <div className="min-h-screen bg-gray-200 text-gray-200 px-6 py-10">
      <div className="max-w-3xl mx-auto space-y-8">
        <header className="text-center">
          <h1 className="text-4xl font-extrabold text-indigo-400">
            Expense Tracker
          </h1>
          <p className="text-gray-400 mt-2">
            Understand where your money goes
          </p>
        </header>

        <div className="bg-gray-900 p-6 rounded-3xl text-center">
          <p className="text-sm text-gray-400">Total Spent</p>
          <p className="text-3xl font-bold text-indigo-400">
            {totalFormatted}
          </p>
        </div>

        <ExpenseForm onExpenseAdded={fetchExpenses} />

        {loading ? (
          <p className="text-center text-gray-400">Loading entries…</p>
        ) : (
          <>
            {/* Expense History */}
            <ExpenseList expenses={expenses} />

            {/* Charts Section (AFTER history) */}
            <ExpenseChart expenses={expenses} />
          </>
        )}
      </div>
    </div>
  );
}

export default App;
