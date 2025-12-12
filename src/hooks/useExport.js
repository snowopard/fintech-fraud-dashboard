import { useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import { exportData } from '../utils/exportUtils';

export const useExport = () => {
  const [exporting, setExporting] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleExport = useCallback(async (data, format, options = {}) => {
    setExporting(true);
    setProgress(0);
    
    try {
      // Simulate export progress
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 90) {
            clearInterval(interval);
            return 90;
          }
          return prev + 10;
        });
      }, 100);

      // Perform export
      exportData(data, format, options);
      
      clearInterval(interval);
      setProgress(100);
      
      toast.success(`Exported successfully as ${format.toUpperCase()}`);
      
      // Reset progress after delay
      setTimeout(() => {
        setExporting(false);
        setProgress(0);
      }, 1000);
      
      return true;
    } catch (err) {
      setExporting(false);
      setProgress(0);
      toast.error(`Export failed: ${err.message}`);
      return false;
    }
  }, []);

  const exportTransactions = useCallback(async (transactions, format, filters = {}) => {
    const options = {
      filename: `transactions_${filters.dateRange || 'all'}`,
      columns: [
        { key: 'id', title: 'Transaction ID' },
        { key: 'timestamp', title: 'Date & Time' },
        { key: 'amount', title: 'Amount' },
        { key: 'currency', title: 'Currency' },
        { key: 'merchant', title: 'Merchant' },
        { key: 'riskLevel', title: 'Risk Level' },
        { key: 'status', title: 'Status' },
        { key: 'country', title: 'Country' }
      ]
    };
    
    return handleExport(transactions, format, options);
  }, [handleExport]);

  const exportFraudAlerts = useCallback(async (alerts, format) => {
    const options = {
      filename: `fraud_alerts_${new Date().toISOString().split('T')[0]}`,
      columns: [
        { key: 'id', title: 'Alert ID' },
        { key: 'timestamp', title: 'Alert Time' },
        { key: 'reason', title: 'Reason' },
        { key: 'severity', title: 'Severity' },
        { key: 'amount', title: 'Amount' },
        { key: 'merchant', title: 'Merchant' },
        { key: 'customerId', title: 'Customer ID' },
        { key: 'status', title: 'Status' }
      ]
    };
    
    return handleExport(alerts, format, options);
  }, [handleExport]);

  return {
    exporting,
    progress,
    exportTransactions,
    exportFraudAlerts,
    handleExport
  };
};