import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import './SessionTimeout.css';

const SessionTimeout = () => {
  const { logout } = useAuth();
  const [showWarning, setShowWarning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    let timer;

    const resetTimer = () => {
      setIsActive(true);
      setShowWarning(false);
      setTimeLeft(300);
    };

    const handleUserActivity = () => {
      resetTimer();
    };

    // Add event listeners for user activity
    window.addEventListener('mousemove', handleUserActivity);
    window.addEventListener('keydown', handleUserActivity);
    window.addEventListener('click', handleUserActivity);
    window.addEventListener('scroll', handleUserActivity);

    if (isActive) {
      timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 60 && prev > 0) {
            setShowWarning(true);
          }
          if (prev <= 0) {
            clearInterval(timer);
            logout();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      clearInterval(timer);
      window.removeEventListener('mousemove', handleUserActivity);
      window.removeEventListener('keydown', handleUserActivity);
      window.removeEventListener('click', handleUserActivity);
      window.removeEventListener('scroll', handleUserActivity);
    };
  }, [isActive, logout]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStayLoggedIn = () => {
    setIsActive(true);
    setShowWarning(false);
    setTimeLeft(300);
  };

  const handleLogoutNow = () => {
    logout();
  };

  if (!showWarning) return null;

  return (
    <div className="session-timeout">
      <div className="timeout-modal">
        <div className="modal-header">
          <h3>Session Timeout Warning</h3>
          <div className="timer">
            ⏰ {formatTime(timeLeft)}
          </div>
        </div>
        
        <div className="modal-content">
          <div className="warning-icon">⚠️</div>
          <h4>Your session is about to expire</h4>
          <p>
            For security reasons, your session will expire in {formatTime(timeLeft)} due to inactivity.
            Do you want to stay logged in?
          </p>
        </div>
        
        <div className="modal-actions">
          <button 
            className="btn btn-outline"
            onClick={handleLogoutNow}
          >
            Log Out Now
          </button>
          <button 
            className="btn btn-primary"
            onClick={handleStayLoggedIn}
          >
            Stay Logged In
          </button>
        </div>
      </div>
      <div className="modal-backdrop" />
    </div>
  );
};

export default SessionTimeout;