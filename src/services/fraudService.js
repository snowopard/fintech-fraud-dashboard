import api from './api';

export const fraudService = {
  // Get fraud alerts
  getFraudAlerts: async (filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    const response = await api.get(`/fraud/alerts?${params}`);
    return response.data;
  },

  // Get fraud alert by ID
  getFraudAlertById: async (id) => {
    const response = await api.get(`/fraud/alerts/${id}`);
    return response.data;
  },

  // Acknowledge fraud alert
  acknowledgeFraudAlert: async (id) => {
    const response = await api.post(`/fraud/alerts/${id}/acknowledge`);
    return response.data;
  },

  // Mark alert as false positive
  markAsFalsePositive: async (id) => {
    const response = await api.post(`/fraud/alerts/${id}/false-positive`);
    return response.data;
  },

  // Get fraud statistics
  getFraudStats: async () => {
    const response = await api.get('/fraud/stats');
    return response.data;
  },

  // Get fraud trends
  getFraudTrends: async (period = '7d') => {
    const response = await api.get(`/fraud/trends?period=${period}`);
    return response.data;
  },

  // Update fraud rules
  updateFraudRules: async (rules) => {
    const response = await api.put('/fraud/rules', rules);
    return response.data;
  }
};