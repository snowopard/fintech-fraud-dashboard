import React from 'react';
import './Badge.css';

const Badge = ({
  children,
  variant = 'default',
  size = 'medium',
  rounded = false,
  className = '',
  ...props
}) => {
  const getVariantClass = () => {
    const variants = {
      default: 'badge-default',
      primary: 'badge-primary',
      secondary: 'badge-secondary',
      success: 'badge-success',
      warning: 'badge-warning',
      danger: 'badge-danger',
      info: 'badge-info'
    };
    return variants[variant] || variants.default;
  };

  const getSizeClass = () => {
    const sizes = {
      small: 'badge-sm',
      medium: 'badge-md',
      large: 'badge-lg'
    };
    return sizes[size] || sizes.medium;
  };

  const classes = [
    'badge',
    getVariantClass(),
    getSizeClass(),
    rounded ? 'badge-rounded' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <span className={classes} {...props}>
      {children}
    </span>
  );
};

export default Badge;