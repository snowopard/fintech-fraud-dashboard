import React from 'react';
import './StatsCard.css';

const StatsCard = ({ title, value, change, isPositive, icon, color = 'primary' }) => {
  const getColorClass = () => {
    const colors = {
      blue: 'color-blue',
      red: 'color-red',
      green: 'color-green',
      purple: 'color-purple',
      yellow: 'color-yellow',
      indigo: 'color-indigo',
      pink: 'color-pink'
    };
    return colors[color] || 'color-primary';
  };

  const getChangeIcon = () => {
    if (!change) return null;
    return isPositive ? '↗' : '↘';
  };

  const getChangeClass = () => {
    if (!change) return '';
    return isPositive ? 'change-positive' : 'change-negative';
  };

  return (
    <div className={`stats-card ${getColorClass()}`}>
      <div className="stats-card-content">
        <div className="stats-header">
          <h4 className="stats-title">{title}</h4>
          <div className="stats-icon">
            {icon}
          </div>
        </div>
        <div className="stats-value">{value}</div>
        {change && (
          <div className={`stats-change ${getChangeClass()}`}>
            <span className="change-icon">{getChangeIcon()}</span>
            <span className="change-text">{change}</span>
          </div>
        )}
      </div>
      <div className="stats-card-decoration"></div>
    </div>
  );
};

export default StatsCard;