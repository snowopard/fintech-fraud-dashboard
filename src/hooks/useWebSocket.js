import { useEffect, useRef, useCallback } from 'react';
import toast from 'react-hot-toast';
import { WS_ENDPOINTS } from '../config/apiEndpoints';

export const useWebSocket = (endpoint, onMessage, options = {}) => {
  const wsRef = useRef(null);
  const reconnectTimeoutRef = useRef(null);
  const reconnectAttemptsRef = useRef(0);
  const maxReconnectAttempts = options.maxReconnectAttempts || 5;
  const reconnectDelay = options.reconnectDelay || 3000;

  const connect = useCallback(() => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      return;
    }

    try {
      const ws = new WebSocket(endpoint);
      
      ws.onopen = () => {
        console.log(`WebSocket connected to ${endpoint}`);
        reconnectAttemptsRef.current = 0;
        
        if (options.onOpen) {
          options.onOpen();
        }
      };
      
      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          onMessage(data);
        } catch (err) {
          console.error('Failed to parse WebSocket message:', err);
        }
      };
      
      ws.onerror = (error) => {
        console.error('WebSocket error:', error);
        if (options.onError) {
          options.onError(error);
        }
      };
      
      ws.onclose = (event) => {
        console.log(`WebSocket disconnected: ${event.code} ${event.reason}`);
        
        if (options.onClose) {
          options.onClose(event);
        }
        
        // Attempt to reconnect if not closed intentionally
        if (event.code !== 1000 && reconnectAttemptsRef.current < maxReconnectAttempts) {
          reconnectTimeoutRef.current = setTimeout(() => {
            reconnectAttemptsRef.current += 1;
            console.log(`Reconnecting... Attempt ${reconnectAttemptsRef.current}`);
            connect();
          }, reconnectDelay * reconnectAttemptsRef.current);
        }
      };
      
      wsRef.current = ws;
    } catch (err) {
      console.error('Failed to create WebSocket connection:', err);
    }
  }, [endpoint, onMessage, options]);

  const disconnect = useCallback(() => {
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
    }
    
    if (wsRef.current) {
      wsRef.current.close(1000, 'Client disconnected');
      wsRef.current = null;
    }
  }, []);

  const send = useCallback((data) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(data));
      return true;
    }
    return false;
  }, []);

  const isConnected = useCallback(() => {
    return wsRef.current?.readyState === WebSocket.OPEN;
  }, []);

  useEffect(() => {
    connect();
    
    return () => {
      disconnect();
    };
  }, [connect, disconnect]);

  return {
    send,
    disconnect,
    isConnected: isConnected(),
    reconnect: connect
  };
};

// Hook for transaction feed WebSocket
export const useTransactionFeed = (onTransaction) => {
  return useWebSocket(
    WS_ENDPOINTS.TRANSACTIONS,
    (data) => {
      if (data.type === 'new-transaction') {
        onTransaction(data.transaction);
        
        if (data.transaction.riskLevel === 'high') {
          toast.error(`🚨 High risk transaction: $${data.transaction.amount}`);
        }
      }
    },
    {
      onError: () => toast.error('Transaction feed disconnected'),
      onOpen: () => toast.success('Live transaction feed connected')
    }
  );
};

// Hook for fraud alerts WebSocket
export const useFraudAlerts = (onAlert) => {
  return useWebSocket(
    WS_ENDPOINTS.FRAUD_ALERTS,
    (data) => {
      if (data.type === 'fraud-alert') {
        onAlert(data.alert);
        toast.error(`🚨 Fraud Alert: ${data.alert.reason}`);
      }
    },
    {
      onError: () => toast.error('Fraud alerts feed disconnected'),
      onOpen: () => toast.success('Live fraud alerts connected')
    }
  );
};