import React from 'react';
import './Button.css';

const Button = ({ 
  children,
  variant = 'primary',
  size = 'medium',
  fullWidth = false,
  disabled = false,
  loading = false,
  icon,
  iconPosition = 'left',
  onClick,
  type = 'button',
  className = '',
  ...props
}) => {
  const getSizeClass = () => {
    const sizes = {
      small: 'btn-sm',
      medium: 'btn-md',
      large: 'btn-lg'
    };
    return sizes[size] || sizes.medium;
  };

  const getVariantClass = () => {
    const variants = {
      primary: 'btn-primary',
      secondary: 'btn-secondary',
      success: 'btn-success',
      warning: 'btn-warning',
      danger: 'btn-danger',
      outline: 'btn-outline',
      ghost: 'btn-ghost',
      link: 'btn-link'
    };
    return variants[variant] || variants.primary;
  };

  const classes = [
    'btn',
    getVariantClass(),
    getSizeClass(),
    fullWidth ? 'btn-full' : '',
    disabled || loading ? 'btn-disabled' : '',
    className
  ].filter(Boolean).join(' ');

  const renderIcon = () => {
    if (!icon) return null;
    
    const iconElement = typeof icon === 'string' ? 
      <span className="btn-icon">{icon}</span> : 
      React.cloneElement(icon, { className: 'btn-icon' });
    
    return iconElement;
  };

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <>
          <span className="btn-spinner"></span>
          {children}
        </>
      ) : (
        <>
          {icon && iconPosition === 'left' && renderIcon()}
          {children}
          {icon && iconPosition === 'right' && renderIcon()}
        </>
      )}
    </button>
  );
};

export default Button;