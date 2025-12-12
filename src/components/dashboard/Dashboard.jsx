import React, { useEffect } from 'react';
import { useTransactions } from '../../context/TransactionContext';
import StatsCard from './StatsCard';
import LiveTransactionFeed from './LiveTransactionFeed';
import FraudOverview from './FraudOverview';
import FraudTrendChart from '../charts/FraudTrendChart';
import RiskDistributionChart from '../charts/RiskDistributionChart';
import { 
  CurrencyDollarIcon,
  ExclamationTriangleIcon,
  ChartBarIcon,
  ShieldCheckIcon,
  ArrowTrendingUpIcon,
  ClockIcon
} from '@heroicons/react/24/outline';
import './Dashboard.css';

const Dashboard = () => {
  const { stats, fetchTransactions, loading } = useTransactions();

  useEffect(() => {
    fetchTransactions();
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading dashboard data...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Fraud Monitoring Dashboard</h1>
          <p className="dashboard-subtitle">Real-time transaction monitoring and fraud detection</p>
        </div>
        <div className="dashboard-actions">
          <button className="btn btn-primary">
            <ExclamationTriangleIcon className="icon-sm" />
            Generate Report
          </button>
          <button className="btn btn-outline">
            <ClockIcon className="icon-sm" />
            Last 24h
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <StatsCard
          title="Total Transactions"
          value={stats.totalTransactions.toLocaleString()}
          change="+12.5%"
          isPositive={true}
          icon={<CurrencyDollarIcon className="icon" />}
          color="blue"
        />
        <StatsCard
          title="Fraud Cases"
          value={stats.fraudCount}
          change="+3.2%"
          isPositive={false}
          icon={<ExclamationTriangleIcon className="icon" />}
          color="red"
        />
        <StatsCard
          title="Fraud Rate"
          value={`${stats.fraudRate}%`}
          change="-0.8%"
          isPositive={true}
          icon={<ChartBarIcon className="icon" />}
          color="green"
        />
        <StatsCard
          title="Avg Transaction"
          value={`$${stats.avgTransaction.toFixed(2)}`}
          change="+5.3%"
          isPositive={true}
          icon={<ArrowTrendingUpIcon className="icon" />}
          color="purple"
        />
      </div>

      <div className="charts-grid">
        <div className="chart-container">
          <div className="chart-header">
            <h3>Fraud Trend (Last 7 Days)</h3>
            <select className="time-select">
              <option>7 Days</option>
              <option>30 Days</option>
              <option>90 Days</option>
            </select>
          </div>
          <FraudTrendChart />
        </div>
        <div className="chart-container">
          <div className="chart-header">
            <h3>Risk Distribution</h3>
            <div className="risk-legend">
              <span className="legend-item">
                <div className="legend-dot high"></div>
                High
              </span>
              <span className="legend-item">
                <div className="legend-dot medium"></div>
                Medium
              </span>
              <span className="legend-item">
                <div className="legend-dot low"></div>
                Low
              </span>
            </div>
          </div>
          <RiskDistributionChart />
        </div>
      </div>

      <div className="content-grid">
        <div className="content-column">
          <div className="section-header">
            <h3>Live Transaction Feed</h3>
            <span className="live-badge">LIVE</span>
          </div>
          <LiveTransactionFeed />
        </div>
        <div className="content-column">
          <div className="section-header">
            <h3>Recent Fraud Alerts</h3>
            <button className="btn btn-outline btn-sm">
              View All
            </button>
          </div>
          <FraudOverview />
        </div>
      </div>

      <div className="compliance-section">
        <div className="compliance-header">
          <ShieldCheckIcon className="icon" />
          <h3>Compliance Status</h3>
        </div>
        <div className="compliance-grid">
          <div className="compliance-item compliant">
            <div className="compliance-icon">🏦</div>
            <div>
              <h4>PCI DSS</h4>
              <p>Fully compliant</p>
            </div>
            <div className="compliance-status">✓</div>
          </div>
          <div className="compliance-item compliant">
            <div className="compliance-icon">🔒</div>
            <div>
              <h4>GDPR</h4>
              <p>Data protection compliant</p>
            </div>
            <div className="compliance-status">✓</div>
          </div>
          <div className="compliance-item warning">
            <div className="compliance-icon">🇪🇺</div>
            <div>
              <h4>PSD2</h4>
              <p>Strong customer authentication required</p>
            </div>
            <div className="compliance-status">⚠</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;