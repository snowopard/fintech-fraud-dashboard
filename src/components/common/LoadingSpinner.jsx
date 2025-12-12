import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = ({
  size = 'medium',
  color = 'primary',
  className = '',
  ...props
}) => {
  const getSizeClass = () => {
    const sizes = {
      small: 'spinner-sm',
      medium: 'spinner-md',
      large: 'spinner-lg',
      xlarge: 'spinner-xl'
    };
    return sizes[size] || sizes.medium;
  };

  const getColorClass = () => {
    const colors = {
      primary: 'spinner-primary',
      white: 'spinner-white',
      gray: 'spinner-gray'
    };
    return colors[color] || colors.primary;
  };

  const classes = [
    'spinner',
    getSizeClass(),
    getColorClass(),
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={classes} {...props}>
      <div className="spinner-ring"></div>
    </div>
  );
};

export default LoadingSpinner;