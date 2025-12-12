import api from './api';

export const complianceService = {
  // Get compliance status
  getComplianceStatus: async () => {
    const response = await api.get('/compliance/status');
    return response.data;
  },

  // Get compliance standards
  getComplianceStandards: async () => {
    const response = await api.get('/compliance/standards');
    return response.data;
  },

  // Update compliance standard
  updateComplianceStandard: async (id, data) => {
    const response = await api.put(`/compliance/standards/${id}`, data);
    return response.data;
  },

  // Get audit logs
  getAuditLogs: async (filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    const response = await api.get(`/compliance/audit-logs?${params}`);
    return response.data;
  },

  // Export audit logs
  exportAuditLogs: async (format, filters) => {
    const params = new URLSearchParams(filters).toString();
    const response = await api.get(`/compliance/audit-logs/export/${format}?${params}`, {
      responseType: 'blob'
    });
    return response.data;
  },

  // Run compliance check
  runComplianceCheck: async () => {
    const response = await api.post('/compliance/check');
    return response.data;
  },

  // Get compliance checklist
  getComplianceChecklist: async () => {
    const response = await api.get('/compliance/checklist');
    return response.data;
  }
};