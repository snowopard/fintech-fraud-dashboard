import React from 'react';
import './ComplianceBadge.css';

const ComplianceBadge = ({ standard }) => {
  const getStatusConfig = () => {
    const configs = {
      compliant: {
        color: '#10b981',
        icon: '✅',
        label: 'Compliant'
      },
      partial: {
        color: '#f59e0b',
        icon: '⚠️',
        label: 'Partial'
      },
      noncompliant: {
        color: '#ef4444',
        icon: '❌',
        label: 'Non-Compliant'
      },
      pending: {
        color: '#6b7280',
        icon: '⏳',
        label: 'Pending'
      }
    };

    return configs[standard.status] || configs.pending;
  };

  const getDaysUntilAudit = () => {
    const nextAudit = new Date(standard.nextAudit);
    const today = new Date();
    const diffTime = nextAudit - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const statusConfig = getStatusConfig();
  const daysUntilAudit = getDaysUntilAudit();

  return (
    <div 
      className="compliance-badge"
      style={{
        borderColor: statusConfig.color,
        borderLeftWidth: '4px'
      }}
    >
      <div className="badge-header">
        <div className="badge-icon">
          {statusConfig.icon}
        </div>
        <div className="badge-title">
          <h3>{standard.name}</h3>
          <span className="badge-version">v{standard.version}</span>
        </div>
        <div 
          className="badge-status"
          style={{ color: statusConfig.color }}
        >
          {statusConfig.label}
        </div>
      </div>

      <div className="badge-content">
        <div className="progress-section">
          <div className="progress-label">
            Requirements: {standard.completed}/{standard.requirements}
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ 
                width: `${(standard.completed / standard.requirements) * 100}%`,
                backgroundColor: statusConfig.color
              }}
            ></div>
          </div>
        </div>

        <div className="audit-info">
          <div className="audit-item">
            <span className="audit-label">Last Audit:</span>
            <span className="audit-value">
              {new Date(standard.lastAudit).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              })}
            </span>
          </div>
          <div className="audit-item">
            <span className="audit-label">Next Audit:</span>
            <span className="audit-value">
              {new Date(standard.nextAudit).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric'
              })}
              <span className={`audit-days ${daysUntilAudit < 30 ? 'warning' : ''}`}>
                ({daysUntilAudit} days)
              </span>
            </span>
          </div>
        </div>
      </div>

      <div className="badge-footer">
        <button className="btn btn-outline btn-sm">
          View Report
        </button>
        <button className="btn btn-primary btn-sm">
          Update Status
        </button>
      </div>
    </div>
  );
};

export default ComplianceBadge;