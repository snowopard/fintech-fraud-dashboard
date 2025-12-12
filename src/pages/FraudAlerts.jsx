import React from 'react';
import AlertPanel from '../components/fraud/AlertPanel';
import MLInsights from '../components/fraud/MLInsights';
import './FraudAlerts.css';

const FraudAlerts = () => {
  return (
    <div className="fraud-alerts-page">
      <div className="page-header">
        <h1>Fraud Detection & Alerts</h1>
        <p>Real-time fraud detection and investigation dashboard</p>
      </div>
      
      <div className="alerts-content">
        <div className="main-alerts">
          <AlertPanel />
        </div>
        <div className="ml-insights">
          <MLInsights />
        </div>
      </div>
    </div>
  );
};

export default FraudAlerts;