import React from 'react';
import './MLInsights.css';

const MLInsights = () => {
  const insights = [
    {
      id: 1,
      title: 'Pattern Detected',
      description: 'Customer typically spends $50-200, recent $1,500 transaction flagged',
      confidence: 92,
      trend: 'increasing'
    },
    {
      id: 2,
      title: 'Geographic Anomaly',
      description: 'Transaction from new country within 2 hours of domestic purchase',
      confidence: 87,
      trend: 'stable'
    },
    {
      id: 3,
      title: 'Velocity Alert',
      description: '5 transactions in 10 minutes after 2 weeks of inactivity',
      confidence: 78,
      trend: 'decreasing'
    },
    {
      id: 4,
      title: 'Device Fingerprint',
      description: 'New device detected with different browser/OS signature',
      confidence: 85,
      trend: 'increasing'
    }
  ];

  const getConfidenceColor = (confidence) => {
    if (confidence >= 90) return '#ef4444';
    if (confidence >= 80) return '#f97316';
    if (confidence >= 70) return '#f59e0b';
    return '#10b981';
  };

  const getTrendIcon = (trend) => {
    const icons = {
      increasing: '📈',
      decreasing: '📉',
      stable: '➡️'
    };
    return icons[trend] || '➡️';
  };

  return (
    <div className="ml-insights">
      <div className="insights-header">
        <h3>ML Fraud Insights</h3>
        <div className="insights-subtitle">
          AI-powered pattern detection and risk assessment
        </div>
      </div>

      <div className="insights-stats">
        <div className="stat-card">
          <div className="stat-value">94%</div>
          <div className="stat-label">Detection Accuracy</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">2.1s</div>
          <div className="stat-label">Avg Response Time</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">0.8%</div>
          <div className="stat-label">False Positive Rate</div>
        </div>
      </div>

      <div className="insights-list">
        {insights.map((insight) => (
          <div key={insight.id} className="insight-card">
            <div className="insight-header">
              <div className="insight-title">{insight.title}</div>
              <div 
                className="insight-confidence"
                style={{ color: getConfidenceColor(insight.confidence) }}
              >
                {insight.confidence}%
              </div>
            </div>
            
            <div className="insight-description">
              {insight.description}
            </div>
            
            <div className="insight-footer">
              <div className="insight-trend">
                <span className="trend-icon">{getTrendIcon(insight.trend)}</span>
                <span className="trend-text">{insight.trend}</span>
              </div>
              <div className="insight-actions">
                <button className="action-btn">Review</button>
                <button className="action-btn primary">Apply Rule</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="insights-footer">
        <div className="model-info">
          <span className="model-label">Active Model:</span>
          <span className="model-name">XGBoost v2.4.1</span>
        </div>
        <div className="training-info">
          <span className="training-label">Last Training:</span>
          <span className="training-date">2024-12-05</span>
        </div>
        <button className="retrain-btn">
          Retrain Model
        </button>
      </div>
    </div>
  );
};

export default MLInsights;