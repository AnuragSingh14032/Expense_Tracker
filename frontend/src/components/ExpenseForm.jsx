import React, { useState } from 'react';
import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';

const ExpenseForm = ({ onExpenseAdded }) => {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!amount || !category || !description || !date) {
      setError('Please fill all fields');
      return;
    }

    const amountInCents = Math.round(parseFloat(amount) * 100);
    if (isNaN(amountInCents) || amountInCents <= 0) {
      setError('Enter a valid amount');
      return;
    }

    setIsSubmitting(true);

    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/expenses`,
        {
          amount: amountInCents,
          category,
          description,
          date,
        },
        {
          headers: { 'Idempotency-Key': uuidv4() },
        }
      );

      setAmount('');
      setCategory('');
      setDescription('');
      setDate('');
      onExpenseAdded();
    } catch {
      setError('Could not save expense');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-gray-900 p-6 rounded-3xl shadow-lg">
      <h2 className="text-2xl font-bold text-indigo-400 mb-4">
        Create Expense 📝
      </h2>

      {error && <p className="text-red-400 text-sm mb-3">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="number"
          step="0.01"
          placeholder="Amount (₹)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full p-3 rounded-xl bg-gray-900 border border-gray-700 text-gray-200"
        />

        <div className="grid grid-cols-2 gap-4">
  <input
    type="date"
    value={date.split('T')[0] || ''}
    onChange={(e) => {
      const time = date.split('T')[1] || '12:00';
      setDate(`${e.target.value}T${time}`);
    }}
    className="w-full p-3 rounded-xl bg-gray-900 border border-gray-700 text-gray-200"
  />

  <input
    type="time"
    value={date.split('T')[1] || '12:00'}
    onChange={(e) => {
      const day = date.split('T')[0] || new Date().toISOString().split('T')[0];
      setDate(`${day}T${e.target.value}`);
    }}
    className="w-full p-3 rounded-xl bg-gray-900 border border-gray-700 text-gray-200"
  />
</div>


        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full p-3 rounded-xl bg-gray-900 border border-gray-700 text-gray-200"
        >
          <option value="">Choose Category</option>
          <option value="Food">🍔 Food</option>
          <option value="Transport">🚕 Transport</option>
          <option value="Entertainment">🎬 Entertainment</option>
          <option value="Utilities">💡 Utilities</option>
          <option value="Health">🏥 Health</option>
          <option value="Other">📦 Other</option>
        </select>

        <input
          type="text"
          placeholder="What did you spend on?"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-3 rounded-xl bg-gray-900 border border-gray-700 text-gray-200"
        />

        <button
          disabled={isSubmitting}
          className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition font-semibold text-white"
        >
          {isSubmitting ? 'Saving…' : 'Save Entry'}
        </button>
      </form>
    </div>
  );
};

export default ExpenseForm;
