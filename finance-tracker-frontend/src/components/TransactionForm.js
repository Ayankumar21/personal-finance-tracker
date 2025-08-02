import React, { useState } from 'react';
import API from '../utils/api';

const TransactionForm = ({ refresh }) => {
  const [form, setForm] = useState({
    amount: '', type: 'expense', category: '', description: '', date: ''
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post('/transactions', form);
    refresh();
    setForm({ amount: '', type: 'expense', category: '', description: '', date: '' });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="amount" placeholder="Amount" onChange={handleChange} value={form.amount} required />
      <select name="type" onChange={handleChange} value={form.type}>
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>
      <input name="category" placeholder="Category" onChange={handleChange} value={form.category} />
      <input name="description" placeholder="Description" onChange={handleChange} value={form.description} />
      <input type="date" name="date" onChange={handleChange} value={form.date} />
      <button type="submit">Add Transaction</button>
    </form>
  );
};

export default TransactionForm;
