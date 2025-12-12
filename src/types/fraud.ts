export interface FraudAlert {
  id: string;
  timestamp: string;
  transactionId: string;
  reason: FraudReason;
  severity: AlertSeverity;
  riskScore: number;
  amount: number;
  currency: string;
  merchant: string;
  customerId: string;
  country: string;
  ipAddress: string;
  device: string;
  status: AlertStatus;
  assignedTo?: string;
  notes?: string;
  metadata?: Record<string, any>;
}

export type FraudReason = 
  | 'Unusual geography'
  | 'Amount anomaly'
  | 'Velocity check'
  | 'Time anomaly'
  | 'IP mismatch'
  | 'Device change'
  | 'Behavior change'
  | 'High-risk merchant';

export type AlertSeverity = 'critical' | 'high' | 'medium' | 'low';

export type AlertStatus = 
  | 'new' 
  | 'investigating' 
  | 'resolved' 
  | 'false_positive' 
  | 'acknowledged';

export interface FraudStats {
  totalAlerts: number;
  criticalAlerts: number;
  highAlerts: number;
  mediumAlerts: number;
  lowAlerts: number;
  avgResponseTime: number;
  falsePositiveRate: number;
  detectionAccuracy: number;
}

export interface FraudTrend {
  date: string;
  highRisk: number;
  mediumRisk: number;
  lowRisk: number;
  total: number;
}

export interface MLInsight {
  id: string;
  title: string;
  description: string;
  confidence: number;
  trend: 'increasing' | 'decreasing' | 'stable';
  factors: string[];
  recommendation?: string;
}