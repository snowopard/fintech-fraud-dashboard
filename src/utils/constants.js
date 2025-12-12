// Risk levels
export const RISK_LEVELS = {
  HIGH: {
    label: 'High Risk',
    color: '#ef4444',
    threshold: 80
  },
  MEDIUM: {
    label: 'Medium Risk',
    color: '#f59e0b',
    threshold: 60
  },
  LOW: {
    label: 'Low Risk',
    color: '#10b981',
    threshold: 40
  },
  SAFE: {
    label: 'Safe',
    color: '#3b82f6',
    threshold: 0
  }
};

// Fraud reason codes
export const FRAUD_REASONS = {
  UNUSUAL_GEOGRAPHY: 'Unusual geography',
  AMOUNT_ANOMALY: 'Amount anomaly',
  VELOCITY_CHECK: 'Velocity check',
  TIME_ANOMALY: 'Time anomaly',
  IP_MISMATCH: 'IP mismatch',
  DEVICE_CHANGE: 'Device change',
  BEHAVIOR_CHANGE: 'Behavior change',
  HIGH_RISK_MERCHANT: 'High-risk merchant'
};

// Transaction statuses
export const TRANSACTION_STATUS = {
  COMPLETED: 'completed',
  PENDING: 'pending',
  FAILED: 'failed',
  REVERSED: 'reversed',
  CANCELLED: 'cancelled',
  DECLINED: 'declined'
};

// Compliance standards
export const COMPLIANCE_STANDARDS = {
  PCI_DSS: 'PCI DSS',
  GDPR: 'GDPR',
  PSD2: 'PSD2',
  SOC2: 'SOC 2',
  HIPAA: 'HIPAA',
  SOX: 'SOX'
};

// Date ranges for filters
export const DATE_RANGES = {
  TODAY: 'today',
  YESTERDAY: 'yesterday',
  LAST_7_DAYS: '7d',
  LAST_30_DAYS: '30d',
  LAST_90_DAYS: '90d',
  THIS_MONTH: 'this_month',
  LAST_MONTH: 'last_month',
  CUSTOM: 'custom'
};

// Export formats
export const EXPORT_FORMATS = {
  CSV: 'csv',
  EXCEL: 'excel',
  PDF: 'pdf',
  JSON: 'json'
};

// Chart colors
export const CHART_COLORS = {
  PRIMARY: '#3b82f6',
  SECONDARY: '#8b5cf6',
  SUCCESS: '#10b981',
  WARNING: '#f59e0b',
  DANGER: '#ef4444',
  INFO: '#3b82f6',
  GRAY: '#6b7280'
};

// API endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    MFA_SETUP: '/auth/mfa/setup',
    MFA_VERIFY: '/auth/mfa/verify',
    ME: '/auth/me'
  },
  TRANSACTIONS: {
    LIST: '/transactions',
    DETAIL: '/transactions/:id',
    STATS: '/transactions/stats',
    EXPORT: '/transactions/export'
  },
  FRAUD: {
    ALERTS: '/fraud/alerts',
    STATS: '/fraud/stats',
    TRENDS: '/fraud/trends',
    RULES: '/fraud/rules'
  },
  COMPLIANCE: {
    STATUS: '/compliance/status',
    STANDARDS: '/compliance/standards',
    AUDIT_LOGS: '/compliance/audit-logs',
    CHECKLIST: '/compliance/checklist'
  }
};

// Local storage keys
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  THEME: 'theme',
  SETTINGS: 'settings',
  RECENT_SEARCHES: 'recent_searches'
};