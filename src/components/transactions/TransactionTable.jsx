import React, { useState, useEffect } from 'react';
import { useTransactions } from '../../context/TransactionContext';
import RiskIndicator from './RiskIndicator';
import './TransactionTable.css';

const TransactionTable = () => {
  const { transactions, loading } = useTransactions();
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [filters, setFilters] = useState({
    riskLevel: 'all',
    status: 'all',
    search: ''
  });
  const [sortConfig, setSortConfig] = useState({
    key: 'timestamp',
    direction: 'desc'
  });

  useEffect(() => {
    filterAndSortTransactions();
  }, [transactions, filters, sortConfig]);

  const filterAndSortTransactions = () => {
    let result = [...transactions];

    // Apply filters
    if (filters.riskLevel !== 'all') {
      result = result.filter(t => t.riskLevel === filters.riskLevel);
    }

    if (filters.status !== 'all') {
      result = result.filter(t => t.status === filters.status);
    }

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(t =>
        t.merchant.toLowerCase().includes(searchLower) ||
        t.customerId.toLowerCase().includes(searchLower) ||
        t.country.toLowerCase().includes(searchLower)
      );
    }

    // Apply sorting
    result.sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });

    setFilteredTransactions(result);
  };

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'desc' ? 'asc' : 'desc'
    }));
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatCurrency = (amount, currency) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency || 'USD',
      minimumFractionDigits: 2
    }).format(amount);
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      completed: { label: 'Completed', class: 'completed' },
      pending: { label: 'Pending', class: 'pending' },
      failed: { label: 'Failed', class: 'failed' },
      reversed: { label: 'Reversed', class: 'reversed' }
    };

    const config = statusConfig[status] || { label: status, class: 'default' };

    return (
      <span className={`status-badge ${config.class}`}>
        {config.label}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="table-loading">
        <div className="loading-spinner"></div>
        <p>Loading transactions...</p>
      </div>
    );
  }

  return (
    <div className="transaction-table-container">
      <div className="table-filters">
        <div className="filter-group">
          <label>Risk Level</label>
          <select
            value={filters.riskLevel}
            onChange={(e) => setFilters(prev => ({ ...prev, riskLevel: e.target.value }))}
          >
            <option value="all">All</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Status</label>
          <select
            value={filters.status}
            onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
          >
            <option value="all">All</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
            <option value="reversed">Reversed</option>
          </select>
        </div>

        <div className="filter-group search-group">
          <label>Search</label>
          <input
            type="text"
            placeholder="Search transactions..."
            value={filters.search}
            onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
          />
        </div>

        <div className="filter-stats">
          Showing {filteredTransactions.length} of {transactions.length} transactions
        </div>
      </div>

      <div className="table-responsive">
        <table className="transaction-table">
          <thead>
            <tr>
              <th onClick={() => handleSort('timestamp')}>
                Date & Time
                {sortConfig.key === 'timestamp' && (
                  <span className="sort-indicator">
                    {sortConfig.direction === 'asc' ? '↑' : '↓'}
                  </span>
                )}
              </th>
              <th onClick={() => handleSort('merchant')}>
                Merchant
                {sortConfig.key === 'merchant' && (
                  <span className="sort-indicator">
                    {sortConfig.direction === 'asc' ? '↑' : '↓'}
                  </span>
                )}
              </th>
              <th onClick={() => handleSort('amount')}>
                Amount
                {sortConfig.key === 'amount' && (
                  <span className="sort-indicator">
                    {sortConfig.direction === 'asc' ? '↑' : '↓'}
                  </span>
                )}
              </th>
              <th onClick={() => handleSort('country')}>
                Country
                {sortConfig.key === 'country' && (
                  <span className="sort-indicator">
                    {sortConfig.direction === 'asc' ? '↑' : '↓'}
                  </span>
                )}
              </th>
              <th onClick={() => handleSort('riskLevel')}>
                Risk Level
                {sortConfig.key === 'riskLevel' && (
                  <span className="sort-indicator">
                    {sortConfig.direction === 'asc' ? '↑' : '↓'}
                  </span>
                )}
              </th>
              <th onClick={() => handleSort('status')}>
                Status
                {sortConfig.key === 'status' && (
                  <span className="sort-indicator">
                    {sortConfig.direction === 'asc' ? '↑' : '↓'}
                  </span>
                )}
              </th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((transaction) => (
              <tr key={transaction.id} className={`risk-${transaction.riskLevel}`}>
                <td>
                  <div className="date-cell">
                    <div className="date">{formatDate(transaction.timestamp)}</div>
                    <div className="time">{formatTime(transaction.timestamp)}</div>
                  </div>
                </td>
                <td>
                  <div className="merchant-cell">
                    <div className="merchant-name">{transaction.merchant}</div>
                    <div className="customer-id">{transaction.customerId}</div>
                  </div>
                </td>
                <td>
                  <div className="amount-cell">
                    <div className="amount">{formatCurrency(transaction.amount, transaction.currency)}</div>
                    <div className="currency">{transaction.currency}</div>
                  </div>
                </td>
                <td>
                  <div className="country-cell">
                    <span className={`flag flag-${transaction.country.toLowerCase()}`}></span>
                    {transaction.country}
                  </div>
                </td>
                <td>
                  <RiskIndicator riskLevel={transaction.riskLevel} showLabel={true} />
                  {transaction.reason && (
                    <div className="reason-tooltip">
                      {transaction.reason}
                    </div>
                  )}
                </td>
                <td>
                  {getStatusBadge(transaction.status)}
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="action-btn view-btn" title="View Details">
                      👁️
                    </button>
                    <button className="action-btn flag-btn" title="Flag for Review">
                      🚩
                    </button>
                    {transaction.riskLevel === 'high' && (
                      <button className="action-btn block-btn" title="Block Transaction">
                        🚫
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredTransactions.length === 0 && (
        <div className="no-results">
          <div className="no-results-icon">🔍</div>
          <h3>No transactions found</h3>
          <p>Try adjusting your filters or search terms</p>
        </div>
      )}

      <div className="table-pagination">
        <button className="pagination-btn" disabled>
          Previous
        </button>
        <div className="pagination-pages">
          <span className="page-active">1</span>
          <span>2</span>
          <span>3</span>
          <span>...</span>
          <span>10</span>
        </div>
        <button className="pagination-btn">
          Next
        </button>
      </div>
    </div>
  );
};

export default TransactionTable;