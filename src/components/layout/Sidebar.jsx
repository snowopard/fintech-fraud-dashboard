 
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  HomeIcon,
  CreditCardIcon,
  ExclamationTriangleIcon,
  ShieldCheckIcon,
  DocumentTextIcon,
  Cog6ToothIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';
import './Sidebar.css';

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { path: '/', icon: HomeIcon, label: 'Dashboard' },
    { path: '/transactions', icon: CreditCardIcon, label: 'Transactions' },
    { path: '/fraud-alerts', icon: ExclamationTriangleIcon, label: 'Fraud Alerts', badge: 3 },
    { path: '/compliance', icon: ShieldCheckIcon, label: 'Compliance' },
    { path: '/audit', icon: DocumentTextIcon, label: 'Audit Logs' },
    { path: '/analytics', icon: ChartBarIcon, label: 'Analytics' },
    { path: '/settings', icon: Cog6ToothIcon, label: 'Settings' },
  ];

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        {!collapsed && <h3 className="sidebar-title">Navigation</h3>}
        <button 
          className="collapse-toggle"
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? (
            <ChevronRightIcon className="icon" />
          ) : (
            <ChevronLeftIcon className="icon" />
          )}
        </button>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <button
            key={item.path}
            className={`nav-button ${isActive(item.path) ? 'active' : ''}`}
            onClick={() => navigate(item.path)}
            title={collapsed ? item.label : ''}
          >
            <item.icon className="nav-icon" />
            {!collapsed && (
              <>
                <span className="nav-label">{item.label}</span>
                {item.badge && (
                  <span className="nav-badge">{item.badge}</span>
                )}
              </>
            )}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        {!collapsed && (
          <div className="compliance-status">
            <div className="status-item">
              <div className="status-dot compliant"></div>
              <span>PCI DSS</span>
            </div>
            <div className="status-item">
              <div className="status-dot compliant"></div>
              <span>GDPR</span>
            </div>
            <div className="status-item">
              <div className="status-dot warning"></div>
              <span>PSD2</span>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;