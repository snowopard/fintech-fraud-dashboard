import React, { useState } from 'react';
import ComplianceBadge from './ComplianceBadge';
import AuditExport from './AuditExport';
import RegulationChecklist from './RegulationChecklist';
import './CompliancePanel.css';

const CompliancePanel = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const complianceStandards = [
    {
      id: 'pci-dss',
      name: 'PCI DSS',
      version: '4.0',
      status: 'compliant',
      lastAudit: '2024-11-15',
      nextAudit: '2025-05-15',
      requirements: 12,
      completed: 12
    },
    {
      id: 'gdpr',
      name: 'GDPR',
      version: '2018/679',
      status: 'compliant',
      lastAudit: '2024-10-20',
      nextAudit: '2025-04-20',
      requirements: 11,
      completed: 11
    },
    {
      id: 'psd2',
      name: 'PSD2',
      version: '2018/389',
      status: 'partial',
      lastAudit: '2024-09-30',
      nextAudit: '2025-03-30',
      requirements: 8,
      completed: 6
    },
    {
      id: 'soc2',
      name: 'SOC 2',
      version: 'Type II',
      status: 'compliant',
      lastAudit: '2024-08-25',
      nextAudit: '2025-02-25',
      requirements: 5,
      completed: 5
    }
  ];

  const auditLogs = [
    {
      id: 1,
      action: 'Data Access',
      user: 'admin@company.com',
      timestamp: '2024-12-05T10:30:00Z',
      resource: 'Transaction Database',
      status: 'allowed'
    },
    {
      id: 2,
      action: 'Export Data',
      user: 'analyst@company.com',
      timestamp: '2024-12-05T09:15:00Z',
      resource: 'Fraud Reports',
      status: 'allowed'
    },
    {
      id: 3,
      action: 'Configuration Change',
      user: 'admin@company.com',
      timestamp: '2024-12-04T16:45:00Z',
      resource: 'Risk Rules',
      status: 'allowed'
    },
    {
      id: 4,
      action: 'Unauthorized Access Attempt',
      user: 'external@unknown.com',
      timestamp: '2024-12-04T02:30:00Z',
      resource: 'Admin Panel',
      status: 'blocked'
    },
    {
      id: 5,
      action: 'Data Deletion Request',
      user: 'user@gdpr-request.com',
      timestamp: '2024-12-03T14:20:00Z',
      resource: 'Customer Data',
      status: 'pending'
    }
  ];

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusBadge = (status) => {
    const config = {
      compliant: { label: 'Compliant', class: 'compliant' },
      partial: { label: 'Partial', class: 'partial' },
      noncompliant: { label: 'Non-Compliant', class: 'noncompliant' },
      allowed: { label: 'Allowed', class: 'allowed' },
      blocked: { label: 'Blocked', class: 'blocked' },
      pending: { label: 'Pending', class: 'pending' }
    };

    const configItem = config[status] || { label: status, class: 'default' };

    return (
      <span className={`status-badge ${configItem.class}`}>
        {configItem.label}
      </span>
    );
  };

  return (
    <div className="compliance-panel">
      <div className="panel-header">
        <h2>Compliance Dashboard</h2>
        <div className="header-actions">
          <AuditExport />
          <button className="btn btn-primary">
            Run Compliance Check
          </button>
        </div>
      </div>

      <div className="panel-tabs">
        <button 
          className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button 
          className={`tab ${activeTab === 'standards' ? 'active' : ''}`}
          onClick={() => setActiveTab('standards')}
        >
          Standards
        </button>
        <button 
          className={`tab ${activeTab === 'audit' ? 'active' : ''}`}
          onClick={() => setActiveTab('audit')}
        >
          Audit Logs
        </button>
        <button 
          className={`tab ${activeTab === 'checklist' ? 'active' : ''}`}
          onClick={() => setActiveTab('checklist')}
        >
          Checklist
        </button>
      </div>

      <div className="panel-content">
        {activeTab === 'overview' && (
          <>
            <div className="compliance-badges-grid">
              {complianceStandards.map((standard) => (
                <ComplianceBadge key={standard.id} standard={standard} />
              ))}
            </div>

            <div className="compliance-stats">
              <div className="stat-card">
                <div className="stat-value">94%</div>
                <div className="stat-label">Overall Compliance</div>
                <div className="stat-progress">
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: '94%' }}></div>
                  </div>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-value">3</div>
                <div className="stat-label">Active Standards</div>
                <div className="stat-detail">PCI DSS, GDPR, PSD2</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">142</div>
                <div className="stat-label">Days Since Last Incident</div>
                <div className="stat-detail">No compliance violations</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">45</div>
                <div className="stat-label">Pending Actions</div>
                <div className="stat-detail">Review required</div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'standards' && (
          <div className="standards-table">
            <table>
              <thead>
                <tr>
                  <th>Standard</th>
                  <th>Version</th>
                  <th>Status</th>
                  <th>Requirements</th>
                  <th>Last Audit</th>
                  <th>Next Audit</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {complianceStandards.map((standard) => (
                  <tr key={standard.id}>
                    <td>
                      <div className="standard-name">
                        <div className="standard-icon">
                          {standard.name === 'PCI DSS' && '💳'}
                          {standard.name === 'GDPR' && '🔒'}
                          {standard.name === 'PSD2' && '🇪🇺'}
                          {standard.name === 'SOC 2' && '🏢'}
                        </div>
                        {standard.name}
                      </div>
                    </td>
                    <td>{standard.version}</td>
                    <td>{getStatusBadge(standard.status)}</td>
                    <td>
                      <div className="requirements-progress">
                        <span className="progress-text">
                          {standard.completed}/{standard.requirements}
                        </span>
                        <div className="progress-bar">
                          <div 
                            className="progress-fill"
                            style={{ 
                              width: `${(standard.completed / standard.requirements) * 100}%`,
                              backgroundColor: standard.status === 'partial' ? '#f59e0b' : '#10b981'
                            }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td>{formatDate(standard.lastAudit)}</td>
                    <td>{formatDate(standard.nextAudit)}</td>
                    <td>
                      <div className="standard-actions">
                        <button className="action-btn">View</button>
                        <button className="action-btn primary">Update</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'audit' && (
          <div className="audit-logs">
            <div className="logs-header">
              <h3>Recent Audit Logs</h3>
              <div className="logs-filters">
                <select className="filter-select">
                  <option>Last 7 days</option>
                  <option>Last 30 days</option>
                  <option>Last 90 days</option>
                </select>
                <input 
                  type="text" 
                  placeholder="Search logs..." 
                  className="search-input"
                />
              </div>
            </div>
            
            <div className="logs-list">
              {auditLogs.map((log) => (
                <div key={log.id} className="log-item">
                  <div className="log-action">{log.action}</div>
                  <div className="log-user">{log.user}</div>
                  <div className="log-timestamp">
                    {new Date(log.timestamp).toLocaleString()}
                  </div>
                  <div className="log-resource">{log.resource}</div>
                  <div className="log-status">
                    {getStatusBadge(log.status)}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="logs-footer">
              <button className="btn btn-outline">
                Load More Logs
              </button>
              <div className="logs-summary">
                Showing {auditLogs.length} of 1,247 total logs
              </div>
            </div>
          </div>
        )}

        {activeTab === 'checklist' && (
          <RegulationChecklist />
        )}
      </div>

      <div className="panel-footer">
        <div className="compliance-summary">
          <div className="summary-item">
            <span className="summary-label">Last Full Audit:</span>
            <span className="summary-value">November 15, 2024</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Auditor:</span>
            <span className="summary-value">Deloitte & Touche</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Next Certification:</span>
            <span className="summary-value">May 15, 2025</span>
          </div>
        </div>
        <div className="footer-actions">
          <button className="btn btn-outline">
            Download Compliance Report
          </button>
          <button className="btn btn-primary">
            Schedule Audit
          </button>
        </div>
      </div>
    </div>
  );
};

export default CompliancePanel;