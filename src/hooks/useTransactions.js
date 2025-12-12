import { useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import { transactionService } from '../services/transactionService';

export const useTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTransactions = useCallback(async (filters = {}) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await transactionService.getTransactions(filters);
      setTransactions(data);
      return data;
    } catch (err) {
      setError(err.message);
      toast.error('Failed to fetch transactions');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchTransactionById = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await transactionService.getTransactionById(id);
      return data;
    } catch (err) {
      setError(err.message);
      toast.error('Failed to fetch transaction details');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateTransactionStatus = useCallback(async (id, status) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await transactionService.updateTransactionStatus(id, status);
      toast.success('Transaction status updated');
      return data;
    } catch (err) {
      setError(err.message);
      toast.error('Failed to update transaction status');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const flagTransaction = useCallback(async (id, reason) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await transactionService.flagTransaction(id, reason);
      toast.success('Transaction flagged for review');
      return data;
    } catch (err) {
      setError(err.message);
      toast.error('Failed to flag transaction');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getTransactionStats = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await transactionService.getTransactionStats();
      return data;
    } catch (err) {
      setError(err.message);
      toast.error('Failed to fetch transaction statistics');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    transactions,
    loading,
    error,
    fetchTransactions,
    fetchTransactionById,
    updateTransactionStatus,
    flagTransaction,
    getTransactionStats,
    setTransactions
  };
};