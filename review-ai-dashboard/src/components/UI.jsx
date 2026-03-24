import React from 'react';
import './components.css';

export const Card = ({ title, children, className = '', headerAction }) => {
  return (
    <div className={`card ${className}`}>
      {(title || headerAction) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          {title && <h3 style={{ fontSize: '1.125rem' }}>{title}</h3>}
          {headerAction}
        </div>
      )}
      {children}
    </div>
  );
};

export const Badge = ({ children, variant = 'neutral' }) => {
  const styles = {
    positive: { backgroundColor: '#ecfdf5', color: '#059669', border: '1px solid #10b98133' },
    negative: { backgroundColor: '#fef2f2', color: '#dc2626', border: '1px solid #ef444433' },
    neutral: { backgroundColor: '#f3f4f6', color: '#4b5563', border: '1px solid #e5e7eb' },
    warning: { backgroundColor: '#fffbeb', color: '#d97706', border: '1px solid #f59e0b33' },
  };

  const style = styles[variant] || styles.neutral;

  return (
    <span style={{
      padding: '0.25rem 0.75rem',
      borderRadius: '9999px',
      fontSize: '0.75rem',
      fontWeight: '600',
      display: 'inline-flex',
      alignItems: 'center',
      ...style
    }}>
      {children}
    </span>
  );
};
