import React, { useState } from 'react';
import { useTransactions } from '../../context/TransactionContext';
import ReasonCodeBadge from './ReasonCodeBadge';
import './AlertPanel.css';

const AlertPanel = () => {
  const { fraudAlerts, acknowledgeAlert } = useTransactions();
  const [selectedAlert, setSelectedAlert] = useState(null);

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const past = new Date(timestamp);
    const diffMs = now - past;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);

    if (diffMins < 60) {
      return `${diffMins} minute${diffMins !== 1 ? 's' : ''} ago`;
    } else if (diffHours < 24) {
      return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
    } else {
      return new Date(timestamp).toLocaleDateString();
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount);
  };

  const getSeverityClass = (riskScore) => {
    if (riskScore >= 80) return 'critical';
    if (riskScore >= 60) return 'high';
    if (riskScore >= 40) return 'medium';
    return 'low';
  };

  const handleAcknowledge = (alertId) => {
    acknowledgeAlert(alertId);
    if (selectedAlert?.id === alertId) {
      setSelectedAlert(null);
    }
  };

  const handleAcknowledgeAll = () => {
    fraudAlerts.forEach(alert => {
      acknowledgeAlert(alert.id);
    });
    setSelectedAlert(null);
  };

  return (
    <div className="alert-panel">
      <div className="panel-header">
        <div className="header-left">
          <h2>Fraud Alerts</h2>
          <span className="alert-count">
            {fraudAlerts.length} Active Alert{fraudAlerts.length !== 1 ? 's' : ''}
          </span>
        </div>
        <div className="header-right">
          <button className="btn btn-outline" onClick={handleAcknowledgeAll}>
            Acknowledge All
          </button>
          <button className="btn btn-primary">
            Export Report
          </button>
        </div>
      </div>

      <div className="panel-content">
        {fraudAlerts.length === 0 ? (
          <div className="no-alerts">
            <div className="no-alerts-icon">✅</div>
            <h3>No Active Alerts</h3>
            <p>All systems are operating normally</p>
          </div>
        ) : (
          <>
            <div className="alerts-list">
              {fraudAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`alert-item severity-${getSeverityClass(alert.riskScore)} ${selectedAlert?.id === alert.id ? 'selected' : ''}`}
                  onClick={() => setSelectedAlert(alert)}
                >
                  <div className="alert-item-header">
                    <div className="alert-time">{formatTimeAgo(alert.timestamp)}</div>
                    <div className="alert-severity">
                      <span className={`severity-dot ${getSeverityClass(alert.riskScore)}`}></span>
                      {getSeverityClass(alert.riskScore).toUpperCase()}
                    </div>
                  </div>
                  
                  <div className="alert-item-content">
                    <div className="alert-merchant">{alert.merchant}</div>
                    <div className="alert-amount">{formatCurrency(alert.amount)}</div>
                    <div className="alert-reason">
                      <ReasonCodeBadge reason={alert.reason} />
                    </div>
                  </div>
                  
                  <div className="alert-item-footer">
                    <div className="alert-customer">Customer: {alert.customerId}</div>
                    <div className="alert-risk">Risk Score: {alert.riskScore}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="alert-details">
              {selectedAlert ? (
                <div className="details-card">
                  <div className="details-header">
                    <h3>Alert Details</h3>
                    <button
                      className="close-details"
                      onClick={() => setSelectedAlert(null)}
                    >
                      ×
                    </button>
                  </div>
                  
                  <div className="details-content">
                    <div className="detail-row">
                      <span className="detail-label">Transaction ID:</span>
                      <span className="detail-value">{selectedAlert.id}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Timestamp:</span>
                      <span className="detail-value">
                        {new Date(selectedAlert.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Merchant:</span>
                      <span className="detail-value">{selectedAlert.merchant}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Amount:</span>
                      <span className="detail-value">{formatCurrency(selectedAlert.amount)}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Customer:</span>
                      <span className="detail-value">{selectedAlert.customerId}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Country:</span>
                      <span className="detail-value">{selectedAlert.country}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">IP Address:</span>
                      <span className="detail-value">{selectedAlert.ipAddress}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Device:</span>
                      <span className="detail-value">{selectedAlert.device}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Risk Score:</span>
                      <span className="detail-value risk-score">{selectedAlert.riskScore}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Reason:</span>
                      <span className="detail-value">
                        <ReasonCodeBadge reason={selectedAlert.reason} />
                      </span>
                    </div>
                    
                    <div className="action-buttons">
                      <button className="btn btn-primary">
                        Investigate
                      </button>
                      <button className="btn btn-outline">
                        Mark as False Positive
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={() => handleAcknowledge(selectedAlert.id)}
                      >
                        Acknowledge
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="details-placeholder">
                  <div className="placeholder-icon">🔍</div>
                  <h3>Select an Alert</h3>
                  <p>Click on any alert from the list to view detailed information and take action.</p>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AlertPanel;