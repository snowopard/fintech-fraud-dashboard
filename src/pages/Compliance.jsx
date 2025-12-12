import React from 'react';
import CompliancePanel from '../components/compliance/CompliancePanel';
import './Compliance.css';

const Compliance = () => {
  return (
    <div className="compliance-page">
      <div className="page-header">
        <h1>Compliance & Regulations</h1>
        <p>Monitor compliance with financial regulations and standards</p>
      </div>
      
      <CompliancePanel />
    </div>
  );
};

export default Compliance;