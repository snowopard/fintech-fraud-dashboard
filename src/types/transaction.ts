export interface Transaction {
  id: string;
  timestamp: string;
  amount: number;
  currency: string;
  merchant: string;
  customerId: string;
  status: TransactionStatus;
  riskLevel: RiskLevel;
  riskScore: number;
  reason?: string;
  country: string;
  ipAddress: string;
  device: string;
  metadata?: Record<string, any>;
}

export type TransactionStatus = 
  | 'completed' 
  | 'pending' 
  | 'failed' 
  | 'reversed' 
  | 'cancelled' 
  | 'declined';

export type RiskLevel = 'high' | 'medium' | 'low' | 'safe';

export interface TransactionStats {
  totalTransactions: number;
  totalAmount: number;
  fraudCount: number;
  fraudRate: number;
  avgTransaction: number;
  highRiskCount: number;
  mediumRiskCount: number;
  lowRiskCount: number;
}

export interface TransactionFilters {
  riskLevel?: RiskLevel | 'all';
  status?: TransactionStatus | 'all';
  dateRange?: string;
  minAmount?: number;
  maxAmount?: number;
  search?: string;
  country?: string;
  merchant?: string;
}

export interface TransactionExportOptions {
  format: 'csv' | 'excel' | 'pdf' | 'json';
  dateRange: string;
  includeSensitive: boolean;
  compression: boolean;
}