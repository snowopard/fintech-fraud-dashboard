import React, { createContext, useState, useContext, useEffect } from 'react';
import { io } from 'socket.io-client';
import toast from 'react-hot-toast';

const TransactionContext = createContext();

export const useTransactions = () => {
  const context = useContext(TransactionContext);
  if (!context) {
    throw new Error('useTransactions must be used within TransactionProvider');
  }
  return context;
};

export const TransactionProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [fraudAlerts, setFraudAlerts] = useState([]);
  const [liveFeed, setLiveFeed] = useState([]);
  const [stats, setStats] = useState({
    totalTransactions: 0,
    fraudCount: 0,
    fraudRate: 0,
    avgTransaction: 0,
    highRiskCount: 0
  });
  const [loading, setLoading] = useState(false);
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    // Initialize WebSocket connection
    const newSocket = io('http://localhost:3001', {
      transports: ['websocket'],
      reconnection: true
    });

    newSocket.on('connect', () => {
      console.log('WebSocket connected');
    });

    newSocket.on('new-transaction', (transaction) => {
      setLiveFeed(prev => [transaction, ...prev.slice(0, 49)]);
      
      if (transaction.riskLevel === 'high') {
        toast.error(`High risk transaction detected: $${transaction.amount}`);
        setFraudAlerts(prev => [transaction, ...prev]);
      }
    });

    newSocket.on('fraud-alert', (alert) => {
      toast.error(`🚨 Fraud Alert: ${alert.reason}`);
      setFraudAlerts(prev => [alert, ...prev]);
    });

    newSocket.on('disconnect', () => {
      console.log('WebSocket disconnected');
    });

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, []);

  const fetchTransactions = async (filters = {}) => {
    setLoading(true);
    try {
      // Mock API call
      const mockTransactions = generateMockTransactions(50);
      setTransactions(mockTransactions);
      
      // Calculate stats
      const fraudCount = mockTransactions.filter(t => t.riskLevel === 'high').length;
      const highRiskCount = mockTransactions.filter(t => t.riskLevel === 'medium' || t.riskLevel === 'high').length;
      const totalAmount = mockTransactions.reduce((sum, t) => sum + t.amount, 0);
      
      setStats({
        totalTransactions: mockTransactions.length,
        fraudCount,
        fraudRate: (fraudCount / mockTransactions.length * 100).toFixed(2),
        avgTransaction: totalAmount / mockTransactions.length,
        highRiskCount
      });
    } catch (error) {
      toast.error('Failed to fetch transactions');
    } finally {
      setLoading(false);
    }
  };

  const exportData = (format, data) => {
    switch (format) {
      case 'csv':
        downloadCSV(data);
        break;
      case 'pdf':
        downloadPDF(data);
        break;
      case 'json':
        downloadJSON(data);
        break;
      default:
        toast.error('Unsupported export format');
    }
  };

  const downloadCSV = (data) => {
    const headers = Object.keys(data[0]).join(',');
    const rows = data.map(item => Object.values(item).join(',')).join('\n');
    const csv = `${headers}\n${rows}`;
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `transactions_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    
    toast.success('CSV exported successfully');
  };

  const downloadJSON = (data) => {
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `transactions_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    
    toast.success('JSON exported successfully');
  };

  const downloadPDF = (data) => {
    // Mock PDF download
    toast.success('PDF export initiated');
  };

  const acknowledgeAlert = (alertId) => {
    setFraudAlerts(prev => prev.filter(alert => alert.id !== alertId));
    toast.success('Alert acknowledged');
  };

  const value = {
    transactions,
    fraudAlerts,
    liveFeed,
    stats,
    loading,
    fetchTransactions,
    exportData,
    acknowledgeAlert,
    socket
  };

  return (
    <TransactionContext.Provider value={value}>
      {children}
    </TransactionContext.Provider>
  );
};

// Helper function to generate mock data
const generateMockTransactions = (count) => {
  const reasons = ['Unusual geography', 'Amount anomaly', 'Velocity check', 'Time anomaly', 'IP mismatch'];
  const statuses = ['completed', 'pending', 'failed', 'reversed'];
  const currencies = ['USD', 'EUR', 'GBP', 'JPY', 'CAD'];
  const countries = ['US', 'UK', 'DE', 'FR', 'JP', 'CA', 'AU'];
  
  return Array.from({ length: count }, (_, i) => ({
    id: `txn_${Date.now()}_${i}`,
    timestamp: new Date(Date.now() - Math.random() * 86400000 * 7).toISOString(),
    amount: parseFloat((Math.random() * 10000).toFixed(2)),
    currency: currencies[Math.floor(Math.random() * currencies.length)],
    merchant: `Merchant ${Math.floor(Math.random() * 100)}`,
    customerId: `cust_${Math.floor(Math.random() * 1000)}`,
    status: statuses[Math.floor(Math.random() * statuses.length)],
    riskLevel: Math.random() > 0.7 ? 'high' : Math.random() > 0.4 ? 'medium' : 'low',
    riskScore: parseFloat((Math.random() * 100).toFixed(1)),
    reason: Math.random() > 0.8 ? reasons[Math.floor(Math.random() * reasons.length)] : null,
    country: countries[Math.floor(Math.random() * countries.length)],
    ipAddress: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
    device: Math.random() > 0.5 ? 'Mobile' : 'Desktop'
  }));
};

export default TransactionContext;