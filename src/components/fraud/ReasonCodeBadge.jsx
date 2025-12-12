import React from 'react';
import './ReasonCodeBadge.css';

const ReasonCodeBadge = ({ reason }) => {
  const getReasonConfig = () => {
    const configs = {
      'Unusual geography': {
        color: '#8b5cf6',
        icon: '🌍',
        description: 'Transaction from unusual location'
      },
      'Amount anomaly': {
        color: '#ef4444',
        icon: '💰',
        description: 'Unusually large transaction amount'
      },
      'Velocity check': {
        color: '#f59e0b',
        icon: '⚡',
        description: 'High frequency of transactions'
      },
      'Time anomaly': {
        color: '#3b82f6',
        icon: '🕒',
        description: 'Transaction at unusual time'
      },
      'IP mismatch': {
        color: '#10b981',
        icon: '🖥️',
        description: 'IP location mismatch'
      },
      'Device change': {
        color: '#ec4899',
        icon: '📱',
        description: 'New device detected'
      },
      'Behavior change': {
        color: '#6366f1',
        icon: '📊',
        description: 'Unusual spending pattern'
      },
      'High-risk merchant': {
        color: '#dc2626',
        icon: '🏪',
        description: 'Transaction with high-risk merchant'
      }
    };

    return configs[reason] || {
      color: '#6b7280',
      icon: '❓',
      description: reason
    };
  };

  const config = getReasonConfig();

  return (
    <div 
      className="reason-badge"
      style={{
        backgroundColor: `${config.color}10`,
        color: config.color,
        borderColor: `${config.color}30`
      }}
      title={config.description}
    >
      <span className="reason-icon">{config.icon}</span>
      <span className="reason-text">{reason}</span>
    </div>
  );
};

export default ReasonCodeBadge;