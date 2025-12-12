import React from 'react';
import ReasonCodeBadge from './ReasonCodeBadge';
import './AlertCard.css';

const AlertCard = ({ alert, onAcknowledge, onInvestigate }) => {
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString([], {
      month: 'short',
      day: 'numeric'
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount);
  };

  const getSeverityColor = (riskScore) => {
    if (riskScore >= 80) return '#ef4444';
    if (riskScore >= 60) return '#f97316';
    if (riskScore >= 40) return '#f59e0b';
    return '#3b82f6';
  };

  return (
    <div 
      className="alert-card"
      style={{
        borderLeft: `4px solid ${getSeverityColor(alert.riskScore)}`
      }}
    >
      <div className="alert-card-header">
        <div className="alert-time">
          <span className="date">{formatDate(alert.timestamp)}</span>
          <span className="time">{formatTime(alert.timestamp)}</span>
        </div>
        <div 
          className="alert-risk-score"
          style={{ color: getSeverityColor(alert.riskScore) }}
        >
          {alert.riskScore}
        </div>
      </div>

      <div className="alert-card-content">
        <div className="alert-merchant">{alert.merchant}</div>
        <div className="alert-amount">{formatCurrency(alert.amount)}</div>
        
        <div className="alert-details">
          <div className="detail-item">
            <span className="detail-label">Customer:</span>
            <span className="detail-value">{alert.customerId}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Country:</span>
            <span className="detail-value">{alert.country}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Device:</span>
            <span className="detail-value">{alert.device}</span>
          </div>
        </div>

        {alert.reason && (
          <div className="alert-reason">
            <ReasonCodeBadge reason={alert.reason} />
          </div>
        )}
      </div>

      <div className="alert-card-footer">
        <button 
          className="btn btn-outline btn-sm"
          onClick={() => onInvestigate && onInvestigate(alert)}
        >
          Investigate
        </button>
        <button 
          className="btn btn-primary btn-sm"
          onClick={() => onAcknowledge && onAcknowledge(alert.id)}
        >
          Acknowledge
        </button>
      </div>
    </div>
  );
};

export default AlertCard;