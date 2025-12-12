 
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import {
  SunIcon,
  MoonIcon,
  BellIcon,
  UserCircleIcon,
  ArrowRightOnRectangleIcon
} from '@heroicons/react/24/outline';
import './Header.css';

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <div className="logo" onClick={() => navigate('/')}>
            <div className="logo-icon">🚀</div>
            <div className="logo-text">
              <span className="logo-primary">FinTech</span>
              <span className="logo-secondary">Monitor</span>
            </div>
          </div>
          
          <nav className="nav">
            <button onClick={() => navigate('/')} className="nav-item">
              Dashboard
            </button>
            <button onClick={() => navigate('/transactions')} className="nav-item">
              Transactions
            </button>
            <button onClick={() => navigate('/fraud-alerts')} className="nav-item">
              Fraud Alerts
            </button>
            <button onClick={() => navigate('/compliance')} className="nav-item">
              Compliance
            </button>
          </nav>
        </div>

        <div className="header-right">
          <button 
            onClick={toggleTheme} 
            className="theme-toggle"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <MoonIcon className="icon" />
            ) : (
              <SunIcon className="icon" />
            )}
          </button>

          <button className="notification-btn" aria-label="Notifications">
            <BellIcon className="icon" />
            <span className="notification-badge">3</span>
          </button>

          <div className="user-menu">
            <div className="user-info">
              <UserCircleIcon className="user-avatar" />
              <div className="user-details">
                <span className="user-name">{user?.name || 'Guest'}</span>
                <span className="user-role">{user?.role || 'User'}</span>
              </div>
            </div>
            
            <div className="dropdown-menu">
              <button className="dropdown-item" onClick={() => navigate('/settings')}>
                Settings
              </button>
              <button className="dropdown-item" onClick={handleLogout}>
                <ArrowRightOnRectangleIcon className="icon-sm" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;