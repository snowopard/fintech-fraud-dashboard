import React from 'react';
import Dashboard from '../components/dashboard/Dashboard';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="home-public">
        <div className="hero-section">
          <h1>FinTech Fraud Monitoring Platform</h1>
          <p>Real-time transaction monitoring and fraud detection for financial institutions</p>
          <button className="btn btn-primary btn-lg">
            Get Started
          </button>
        </div>
      </div>
    );
  }

  return <Dashboard />;
};

export default Home;