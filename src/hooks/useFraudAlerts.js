import { useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import { fraudService } from '../services/fraudService';

export const useFraudAlerts = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchAlerts = useCallback(async (filters = {}) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await fraudService.getFraudAlerts(filters);
      setAlerts(data);
      return data;
    } catch (err) {
      setError(err.message);
      toast.error('Failed to fetch fraud alerts');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchAlertById = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await fraudService.getFraudAlertById(id);
      return data;
    } catch (err) {
      setError(err.message);
      toast.error('Failed to fetch alert details');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const acknowledgeAlert = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await fraudService.acknowledgeFraudAlert(id);
      setAlerts(prev => prev.filter(alert => alert.id !== id));
      toast.success('Alert acknowledged');
      return data;
    } catch (err) {
      setError(err.message);
      toast.error('Failed to acknowledge alert');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const markAsFalsePositive = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await fraudService.markAsFalsePositive(id);
      setAlerts(prev => prev.filter(alert => alert.id !== id));
      toast.success('Marked as false positive');
      return data;
    } catch (err) {
      setError(err.message);
      toast.error('Failed to update alert');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getFraudStats = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await fraudService.getFraudStats();
      return data;
    } catch (err) {
      setError(err.message);
      toast.error('Failed to fetch fraud statistics');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getFraudTrends = useCallback(async (period = '7d') => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await fraudService.getFraudTrends(period);
      return data;
    } catch (err) {
      setError(err.message);
      toast.error('Failed to fetch fraud trends');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    alerts,
    loading,
    error,
    fetchAlerts,
    fetchAlertById,
    acknowledgeAlert,
    markAsFalsePositive,
    getFraudStats,
    getFraudTrends,
    setAlerts
  };
};