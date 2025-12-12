import React from 'react';
import './Card.css';

const Card = ({
  children,
  title,
  subtitle,
  headerAction,
  footer,
  className = '',
  hoverable = false,
  bordered = true,
  padding = 'medium',
  ...props
}) => {
  const getPaddingClass = () => {
    const paddings = {
      none: 'p-0',
      small: 'p-sm',
      medium: 'p-md',
      large: 'p-lg',
      xlarge: 'p-xl'
    };
    return paddings[padding] || paddings.medium;
  };

  const classes = [
    'card',
    getPaddingClass(),
    hoverable ? 'card-hover' : '',
    bordered ? 'card-bordered' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={classes} {...props}>
      {(title || subtitle || headerAction) && (
        <div className="card-header">
          <div className="card-title-section">
            {title && <h3 className="card-title">{title}</h3>}
            {subtitle && <p className="card-subtitle">{subtitle}</p>}
          </div>
          {headerAction && (
            <div className="card-header-action">
              {headerAction}
            </div>
          )}
        </div>
      )}
      
      <div className="card-content">
        {children}
      </div>
      
      {footer && (
        <div className="card-footer">
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card;