import React, { useEffect } from 'react';
import TransactionTable from '../components/transactions/TransactionTable';
import TransactionFilters from '../components/transactions/TransactionFilters';
import { useTransactions } from '../context/TransactionContext';
import './Transactions.css';

const Transactions = () => {
  const { fetchTransactions } = useTransactions();

  useEffect(() => {
    fetchTransactions();
  }, []);

  return (
    <div className="transactions-page">
      <div className="page-header">
        <h1>Transaction Monitoring</h1>
        <p>Monitor and analyze all financial transactions in real-time</p>
      </div>
      
      <TransactionFilters />
      <TransactionTable />
    </div>
  );
};

export default Transactions;