import React, { useState } from 'react';
import './RegulationChecklist.css';

const RegulationChecklist = () => {
  const [checklist, setChecklist] = useState([
    {
      id: 1,
      regulation: 'PCI DSS',
      requirement: 'Requirement 1: Install and maintain network security controls',
      status: 'completed',
      dueDate: '2024-12-15',
      assignedTo: 'Security Team'
    },
    {
      id: 2,
      regulation: 'PCI DSS',
      requirement: 'Requirement 2: Apply secure configurations',
      status: 'in-progress',
      dueDate: '2024-12-20',
      assignedTo: 'DevOps'
    },
    {
      id: 3,
      regulation: 'PCI DSS',
      requirement: 'Requirement 3: Protect stored cardholder data',
      status: 'completed',
      dueDate: '2024-12-10',
      assignedTo: 'Security Team'
    },
    {
      id: 4,
      regulation: 'PCI DSS',
      requirement: 'Requirement 4: Encrypt transmission of cardholder data',
      status: 'pending',
      dueDate: '2024-12-25',
      assignedTo: 'Network Team'
    },
    {
      id: 5,
      regulation: 'GDPR',
      requirement: 'Article 5: Principles relating to processing of personal data',
      status: 'completed',
      dueDate: '2024-11-30',
      assignedTo: 'Legal Team'
    },
    {
      id: 6,
      regulation: 'GDPR',
      requirement: 'Article 6: Lawfulness of processing',
      status: 'completed',
      dueDate: '2024-11-30',
      assignedTo: 'Legal Team'
    },
    {
      id: 7,
      regulation: 'GDPR',
      requirement: 'Article 17: Right to erasure ("right to be forgotten")',
      status: 'in-progress',
      dueDate: '2024-12-31',
      assignedTo: 'Engineering'
    },
    {
      id: 8,
      regulation: 'PSD2',
      requirement: 'Strong Customer Authentication (SCA)',
      status: 'in-progress',
      dueDate: '2025-01-15',
      assignedTo: 'Product Team'
    },
    {
      id: 9,
      regulation: 'PSD2',
      requirement: 'Secure communication (API security)',
      status: 'pending',
      dueDate: '2025-01-31',
      assignedTo: 'Engineering'
    }
  ]);

  const [filter, setFilter] = useState('all');

  const handleStatusChange = (id, newStatus) => {
    setChecklist(prev => 
      prev.map(item => 
        item.id === id ? { ...item, status: newStatus } : item
      )
    );
  };

  const filteredChecklist = checklist.filter(item => {
    if (filter === 'all') return true;
    return item.status === filter;
  });

  const getStatusColor = (status) => {
    const colors = {
      completed: '#10b981',
      'in-progress': '#f59e0b',
      pending: '#6b7280'
    };
    return colors[status] || '#6b7280';
  };

  const getStatusIcon = (status) => {
    const icons = {
      completed: '✅',
      'in-progress': '🔄',
      pending: '⏳'
    };
    return icons[status] || '❓';
  };

  const getDaysUntilDue = (dueDate) => {
    const due = new Date(dueDate);
    const today = new Date();
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const progress = {
    total: checklist.length,
    completed: checklist.filter(item => item.status === 'completed').length,
    inProgress: checklist.filter(item => item.status === 'in-progress').length,
    pending: checklist.filter(item => item.status === 'pending').length
  };

  const completionRate = Math.round((progress.completed / progress.total) * 100);

  return (
    <div className="regulation-checklist">
      <div className="checklist-header">
        <h3>Regulation Compliance Checklist</h3>
        <div className="completion-rate">
          <div className="rate-value">{completionRate}%</div>
          <div className="rate-label">Complete</div>
        </div>
      </div>

      <div className="progress-summary">
        <div className="progress-item completed">
          <div className="progress-count">{progress.completed}</div>
          <div className="progress-label">Completed</div>
        </div>
        <div className="progress-item in-progress">
          <div className="progress-count">{progress.inProgress}</div>
          <div className="progress-label">In Progress</div>
        </div>
        <div className="progress-item pending">
          <div className="progress-count">{progress.pending}</div>
          <div className="progress-label">Pending</div>
        </div>
      </div>

      <div className="checklist-filters">
        <button 
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All ({progress.total})
        </button>
        <button 
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Completed ({progress.completed})
        </button>
        <button 
          className={`filter-btn ${filter === 'in-progress' ? 'active' : ''}`}
          onClick={() => setFilter('in-progress')}
        >
          In Progress ({progress.inProgress})
        </button>
        <button 
          className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
          onClick={() => setFilter('pending')}
        >
          Pending ({progress.pending})
        </button>
      </div>

      <div className="checklist-items">
        {filteredChecklist.map((item) => {
          const daysUntilDue = getDaysUntilDue(item.dueDate);
          const isOverdue = daysUntilDue < 0;
          const isDueSoon = daysUntilDue >= 0 && daysUntilDue <= 7;

          return (
            <div key={item.id} className="checklist-item">
              <div className="item-header">
                <div className="item-regulation">
                  <span className="regulation-badge">{item.regulation}</span>
                  <span className="item-requirement">{item.requirement}</span>
                </div>
                <div className="item-status">
                  <select
                    value={item.status}
                    onChange={(e) => handleStatusChange(item.id, e.target.value)}
                    className="status-select"
                    style={{ color: getStatusColor(item.status) }}
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                  <span className="status-icon">
                    {getStatusIcon(item.status)}
                  </span>
                </div>
              </div>

              <div className="item-details">
                <div className="detail">
                  <span className="detail-label">Due Date:</span>
                  <span className={`detail-value ${isOverdue ? 'overdue' : ''} ${isDueSoon ? 'due-soon' : ''}`}>
                    {new Date(item.dueDate).toLocaleDateString()}
                    {isOverdue && <span className="due-badge">OVERDUE</span>}
                    {isDueSoon && <span className="due-badge">DUE SOON</span>}
                  </span>
                </div>
                <div className="detail">
                  <span className="detail-label">Assigned To:</span>
                  <span className="detail-value">{item.assignedTo}</span>
                </div>
                <div className="detail">
                  <span className="detail-label">Days Left:</span>
                  <span className={`detail-value ${isOverdue ? 'overdue' : ''} ${isDueSoon ? 'due-soon' : ''}`}>
                    {isOverdue ? `Overdue by ${Math.abs(daysUntilDue)} days` : `${daysUntilDue} days`}
                  </span>
                </div>
              </div>

              <div className="item-actions">
                <button className="action-btn">
                  View Details
                </button>
                <button className="action-btn primary">
                  Update Progress
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredChecklist.length === 0 && (
        <div className="no-items">
          <div className="no-items-icon">📋</div>
          <h4>No items found</h4>
          <p>Try selecting a different filter</p>
        </div>
      )}

      <div className="checklist-footer">
        <button className="btn btn-outline">
          Add New Requirement
        </button>
        <button className="btn btn-primary">
          Generate Compliance Report
        </button>
      </div>
    </div>
  );
};

export default RegulationChecklist;