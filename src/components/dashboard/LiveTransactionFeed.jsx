import React, { useEffect, useState } from 'react';
import { useTransactions } from '../../context/TransactionContext';
import RiskIndicator from '../transactions/RiskIndicator';
import './LiveTransactionFeed.css';

const LiveTransactionFeed = () => {
  const { liveFeed } = useTransactions();
  const [visibleTransactions, setVisibleTransactions] = useState([]);

  useEffect(() => {
    if (liveFeed.length > 0) {
      setVisibleTransactions(liveFeed.slice(0, 10));
    }
  }, [liveFeed]);

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatCurrency = (amount, currency = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2
    }).format(amount);
  };

  return (
    <div className="live-feed">
      <div className="feed-header">
        <div className="feed-title">Live Transactions</div>
        <div className="feed-stats">
          <span className="stat-item">
            <span className="stat-dot high"></span>
            {liveFeed.filter(t => t.riskLevel === 'high').length} High Risk
          </span>
          <span className="stat-item">
            <span className="stat-dot medium"></span>
            {liveFeed.filter(t => t.riskLevel === 'medium').length} Medium
          </span>
        </div>
      </div>
      
      <div className="feed-list">
        {visibleTransactions.length === 0 ? (
          <div className="empty-feed">
            <div className="empty-icon">📡</div>
            <p>Waiting for live transactions...</p>
            <small>Real-time data will appear here</small>
          </div>
        ) : (
          visibleTransactions.map((transaction) => (
            <div key={transaction.id} className="feed-item">
              <div className="feed-item-left">
                <div className="transaction-time">
                  {formatTime(transaction.timestamp)}
                </div>
                <div className="transaction-merchant">
                  {transaction.merchant}
                </div>
                <div className="transaction-country">
                  {transaction.country}
                </div>
              </div>
              
              <div className="feed-item-right">
                <div className="transaction-amount">
                  {formatCurrency(transaction.amount, transaction.currency)}
                </div>
                <RiskIndicator riskLevel={transaction.riskLevel} />
              </div>
              
              {transaction.reason && (
                <div className="transaction-reason">
                  <span className="reason-badge">{transaction.reason}</span>
                </div>
              )}
            </div>
          ))
        )}
      </div>
      
      {liveFeed.length > 10 && (
        <div className="feed-footer">
          <button className="view-all-btn">
            View All Transactions ({liveFeed.length})
          </button>
        </div>
      )}
    </div>
  );
};

export default LiveTransactionFeed;