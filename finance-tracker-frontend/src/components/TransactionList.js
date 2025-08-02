import React from 'react';
import API from '../utils/api';

const TransactionList = ({ transactions, refresh }) => {
  const deleteTransaction = async (id) => {
    await API.delete(`/transactions/${id}`);
    refresh();
  };

  return (
    <ul>
      {transactions.map((t) => (
        <li key={t._id}>
          ₹{t.amount} - {t.category} - {t.type} - {new Date(t.date).toLocaleDateString()}
          <button onClick={() => deleteTransaction(t._id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
};

export default TransactionList;
