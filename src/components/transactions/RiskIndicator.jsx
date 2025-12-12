import React from 'react';
import './RiskIndicator.css';

const RiskIndicator = ({ riskLevel, showLabel = false, compact = false }) => {
  const getRiskConfig = () => {
    const configs = {
      low: {
        label: 'Low Risk',
        color: '#10b981',
        bgColor: 'rgba(16, 185, 129, 0.1)',
        icon: '✓'
      },
      medium: {
        label: 'Medium Risk',
        color: '#f59e0b',
        bgColor: 'rgba(245, 158, 11, 0.1)',
        icon: '⚠'
      },
      high: {
        label: 'High Risk',
        color: '#ef4444',
        bgColor: 'rgba(239, 68, 68, 0.1)',
        icon: '🚨'
      }
    };

    return configs[riskLevel] || configs.medium;
  };

  const config = getRiskConfig();

  if (compact) {
    return (
      <div 
        className="risk-indicator-compact"
        style={{
          backgroundColor: config.bgColor,
          color: config.color,
          borderColor: config.color
        }}
        title={config.label}
      >
        {config.icon}
      </div>
    );
  }

  return (
    <div className="risk-indicator">
      <div 
        className="risk-dot"
        style={{
          backgroundColor: config.color,
          boxShadow: `0 0 0 4px ${config.bgColor}`
        }}
      />
      {showLabel && (
        <span className="risk-label">{config.label}</span>
      )}
    </div>
  );
};

export default RiskIndicator;