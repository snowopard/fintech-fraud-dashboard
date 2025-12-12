import React, { useState, useEffect } from 'react';
import './Toast.css';

const Toast = ({
  message,
  type = 'info',
  duration = 5000,
  onClose,
  position = 'top-right',
  className = '',
  ...props
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (duration) {
      const timer = setTimeout(() => {
        handleClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [duration]);

  const handleClose = () => {
    setIsExiting(true);
    setTimeout(() => {
      setIsVisible(false);
      onClose && onClose();
    }, 300);
  };

  const getTypeIcon = () => {
    const icons = {
      success: '✅',
      error: '❌',
      warning: '⚠️',
      info: 'ℹ️',
      loading: '⏳'
    };
    return icons[type] || icons.info;
  };

  const getTypeClass = () => {
    const classes = {
      success: 'toast-success',
      error: 'toast-error',
      warning: 'toast-warning',
      info: 'toast-info',
      loading: 'toast-loading'
    };
    return classes[type] || classes.info;
  };

  const getPositionClass = () => {
    const positions = {
      'top-left': 'position-top-left',
      'top-right': 'position-top-right',
      'top-center': 'position-top-center',
      'bottom-left': 'position-bottom-left',
      'bottom-right': 'position-bottom-right',
      'bottom-center': 'position-bottom-center'
    };
    return positions[position] || positions['top-right'];
  };

  if (!isVisible) return null;

  const classes = [
    'toast',
    getTypeClass(),
    getPositionClass(),
    isExiting ? 'toast-exit' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={classes} {...props}>
      <div className="toast-content">
        <span className="toast-icon">{getTypeIcon()}</span>
        <span className="toast-message">{message}</span>
      </div>
      <button className="toast-close" onClick={handleClose} aria-label="Close">
        ×
      </button>
    </div>
  );
};

export default Toast;