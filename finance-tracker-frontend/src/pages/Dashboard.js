import React, { useEffect, useState } from 'react';
import API from '../utils/api';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';

const Dashboard = () => {
  const [transactions, setTransactions] = useState([]);

  const fetchTransactions = async () => {
    const res = await API.get('/transactions');
    setTransactions(res.data);
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>
      <TransactionForm refresh={fetchTransactions} />
      <TransactionList transactions={transactions} refresh={fetchTransactions} />
    </div>
  );
};

export default Dashboard;
