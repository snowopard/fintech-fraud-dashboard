import React from 'react';
import { useTransactions } from '../../context/TransactionContext';
import ReasonCodeBadge from '../fraud/ReasonCodeBadge';
import './FraudOverview.css';

const FraudOverview = () => {
  const { fraudAlerts } = useTransactions();

  const getRecentAlerts = () => {
    return fraudAlerts.slice(0, 5);
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const past = new Date(timestamp);
    const diffMs = now - past;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) {
      return `${diffMins}m ago`;
    } else if (diffHours < 24) {
      return `${diffHours}h ago`;
    } else {
      return `${diffDays}d ago`;
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getAlertSeverity = (riskScore) => {
    if (riskScore >= 80) return 'critical';
    if (riskScore >= 60) return 'high';
    if (riskScore >= 40) return 'medium';
    return 'low';
  };

  return (
    <div className="fraud-overview">
      <div className="alerts-list">
        {getRecentAlerts().length === 0 ? (
          <div className="no-alerts">
            <div className="no-alerts-icon">✅</div>
            <p>No recent fraud alerts</p>
            <small>All systems operational</small>
          </div>
        ) : (
          getRecentAlerts().map((alert) => (
            <div key={alert.id} className={`alert-card severity-${getAlertSeverity(alert.riskScore)}`}>
              <div className="alert-header">
                <div className="alert-time">{formatTimeAgo(alert.timestamp)}</div>
                <div className="alert-amount">{formatCurrency(alert.amount)}</div>
              </div>
              
              <div className="alert-content">
                <div className="alert-merchant">{alert.merchant}</div>
                <div className="alert-details">
                  <span className="alert-customer">Customer: {alert.customerId}</span>
                  <span className="alert-country">Country: {alert.country}</span>
                </div>
              </div>
              
              {alert.reason && (
                <div className="alert-reason">
                  <ReasonCodeBadge reason={alert.reason} />
                </div>
              )}
              
              <div className="alert-footer">
                <div className="alert-risk">
                  <span className="risk-label">Risk Score:</span>
                  <span className="risk-value">{alert.riskScore}</span>
                </div>
                <button className="alert-action">
                  Investigate
                </button>
              </div>
            </div>
          ))
        )}
      </div>
      
      {fraudAlerts.length > 0 && (
        <div className="alerts-summary">
          <div className="summary-item">
            <span className="summary-label">Total Alerts:</span>
            <span className="summary-value">{fraudAlerts.length}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Critical:</span>
            <span className="summary-value critical">
              {fraudAlerts.filter(a => getAlertSeverity(a.riskScore) === 'critical').length}
            </span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Avg Response Time:</span>
            <span className="summary-value">4.2m</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default FraudOverview;