import api from './api';

export const transactionService = {
  // Get transactions with filters
  getTransactions: async (filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    const response = await api.get(`/transactions?${params}`);
    return response.data;
  },

  // Get transaction by ID
  getTransactionById: async (id) => {
    const response = await api.get(`/transactions/${id}`);
    return response.data;
  },

  // Update transaction status
  updateTransactionStatus: async (id, status) => {
    const response = await api.patch(`/transactions/${id}/status`, { status });
    return response.data;
  },

  // Flag transaction for review
  flagTransaction: async (id, reason) => {
    const response = await api.post(`/transactions/${id}/flag`, { reason });
    return response.data;
  },

  // Export transactions
  exportTransactions: async (format, filters) => {
    const params = new URLSearchParams(filters).toString();
    const response = await api.get(`/transactions/export/${format}?${params}`, {
      responseType: 'blob'
    });
    return response.data;
  },

  // Get transaction statistics
  getTransactionStats: async () => {
    const response = await api.get('/transactions/stats');
    return response.data;
  }
};