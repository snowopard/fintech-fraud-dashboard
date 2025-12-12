const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: `${API_BASE_URL}/auth/login`,
    LOGOUT: `${API_BASE_URL}/auth/logout`,
    REFRESH_TOKEN: `${API_BASE_URL}/auth/refresh`,
    ME: `${API_BASE_URL}/auth/me`,
    MFA: {
      SETUP: `${API_BASE_URL}/auth/mfa/setup`,
      VERIFY: `${API_BASE_URL}/auth/mfa/verify`,
      DISABLE: `${API_BASE_URL}/auth/mfa/disable`
    }
  },
  
  // Transactions
  TRANSACTIONS: {
    BASE: `${API_BASE_URL}/transactions`,
    LIST: `${API_BASE_URL}/transactions`,
    DETAIL: (id) => `${API_BASE_URL}/transactions/${id}`,
    STATS: `${API_BASE_URL}/transactions/stats`,
    EXPORT: `${API_BASE_URL}/transactions/export`,
    BATCH_UPDATE: `${API_BASE_URL}/transactions/batch`
  },
  
  // Fraud Detection
  FRAUD: {
    ALERTS: `${API_BASE_URL}/fraud/alerts`,
    ALERT_DETAIL: (id) => `${API_BASE_URL}/fraud/alerts/${id}`,
    STATS: `${API_BASE_URL}/fraud/stats`,
    TRENDS: `${API_BASE_URL}/fraud/trends`,
    RULES: `${API_BASE_URL}/fraud/rules`,
    MODELS: `${API_BASE_URL}/fraud/models`
  },
  
  // Compliance
  COMPLIANCE: {
    STATUS: `${API_BASE_URL}/compliance/status`,
    STANDARDS: `${API_BASE_URL}/compliance/standards`,
    STANDARD_DETAIL: (id) => `${API_BASE_URL}/compliance/standards/${id}`,
    AUDIT_LOGS: `${API_BASE_URL}/compliance/audit-logs`,
    CHECKLIST: `${API_BASE_URL}/compliance/checklist`,
    REPORT: `${API_BASE_URL}/compliance/report`
  },
  
  // Analytics
  ANALYTICS: {
    DASHBOARD: `${API_BASE_URL}/analytics/dashboard`,
    METRICS: `${API_BASE_URL}/analytics/metrics`,
    REPORTS: `${API_BASE_URL}/analytics/reports`
  },
  
  // System
  SYSTEM: {
    HEALTH: `${API_BASE_URL}/system/health`,
    METRICS: `${API_BASE_URL}/system/metrics`,
    LOGS: `${API_BASE_URL}/system/logs`,
    CONFIG: `${API_BASE_URL}/system/config`
  },
  
  // Users
  USERS: {
    BASE: `${API_BASE_URL}/users`,
    LIST: `${API_BASE_URL}/users`,
    DETAIL: (id) => `${API_BASE_URL}/users/${id}`,
    ROLES: `${API_BASE_URL}/users/roles`,
    PERMISSIONS: `${API_BASE_URL}/users/permissions`
  }
};

// WebSocket endpoints
export const WS_ENDPOINTS = {
  TRANSACTIONS: process.env.REACT_APP_WS_URL 
    ? `${process.env.REACT_APP_WS_URL}/transactions`
    : 'ws://localhost:3001/ws/transactions',
  
  FRAUD_ALERTS: process.env.REACT_APP_WS_URL
    ? `${process.env.REACT_APP_WS_URL}/fraud-alerts`
    : 'ws://localhost:3001/ws/fraud-alerts',
  
  SYSTEM_METRICS: process.env.REACT_APP_WS_URL
    ? `${process.env.REACT_APP_WS_URL}/system-metrics`
    : 'ws://localhost:3001/ws/system-metrics'
};

export default API_ENDPOINTS;