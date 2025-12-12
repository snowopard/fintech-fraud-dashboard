import React from 'react';
import RiskIndicator from './RiskIndicator';
import './TransactionRow.css';

const TransactionRow = ({ transaction, onSelect }) => {
  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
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
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getStatusIcon = (status) => {
    const icons = {
      completed: '✅',
      pending: '⏳',
      failed: '❌',
      reversed: '↩️'
    };
    return icons[status] || '❓';
  };

  return (
    <div 
      className={`transaction-row risk-${transaction.riskLevel}`}
      onClick={() => onSelect && onSelect(transaction)}
    >
      <div className="transaction-cell date-cell">
        <div className="date">{formatDate(transaction.timestamp)}</div>
        <div className="time">{formatTime(transaction.timestamp)}</div>
      </div>

      <div className="transaction-cell merchant-cell">
        <div className="merchant-name">{transaction.merchant}</div>
        <div className="customer-id">{transaction.customerId}</div>
      </div>

      <div className="transaction-cell amount-cell">
        <div className="amount">{formatCurrency(transaction.amount, transaction.currency)}</div>
        <div className="currency">{transaction.currency}</div>
      </div>

      <div className="transaction-cell country-cell">
        <span className="country-flag">🌍</span>
        <span className="country-name">{transaction.country}</span>
      </div>

      <div className="transaction-cell risk-cell">
        <RiskIndicator riskLevel={transaction.riskLevel} showLabel={false} compact={true} />
        {transaction.reason && (
          <div className="risk-reason" title={transaction.reason}>
            {transaction.reason}
          </div>
        )}
      </div>

      <div className="transaction-cell status-cell">
        <span className="status-icon" title={transaction.status}>
          {getStatusIcon(transaction.status)}
        </span>
        <span className="status-label">{transaction.status}</span>
      </div>

      <div className="transaction-cell actions-cell">
        <button 
          className="action-btn view-btn"
          onClick={(e) => {
            e.stopPropagation();
            onSelect && onSelect(transaction);
          }}
          title="View Details"
        >
          👁️
        </button>
        <button 
          className="action-btn flag-btn"
          onClick={(e) => {
            e.stopPropagation();
            // Handle flag action
          }}
          title="Flag for Review"
        >
          🚩
        </button>
      </div>
    </div>
  );
};

export default TransactionRow;