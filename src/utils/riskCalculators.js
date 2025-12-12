// Calculate risk score based on transaction data
export const calculateRiskScore = (transaction) => {
  let score = 0;
  
  // Amount risk (higher amounts = higher risk)
  if (transaction.amount > 10000) score += 30;
  else if (transaction.amount > 5000) score += 20;
  else if (transaction.amount > 1000) score += 10;
  
  // Time risk (unusual hours = higher risk)
  const hour = new Date(transaction.timestamp).getHours();
  if (hour >= 22 || hour <= 6) score += 20;
  
  // Location risk (unusual country = higher risk)
  const usualCountries = ['US', 'CA', 'GB', 'AU', 'DE'];
  if (!usualCountries.includes(transaction.country)) score += 25;
  
  // Velocity risk (multiple recent transactions)
  // This would normally check against user's transaction history
  score += Math.min(transaction.velocity || 0, 25);
  
  // Device risk (new device = higher risk)
  if (transaction.device === 'new') score += 20;
  
  return Math.min(score, 100);
};

// Determine risk level from score
export const getRiskLevel = (score) => {
  if (score >= 80) return 'high';
  if (score >= 60) return 'medium';
  if (score >= 40) return 'low';
  return 'safe';
};

// Get risk color
export const getRiskColor = (riskLevel) => {
  const colors = {
    high: '#ef4444',
    medium: '#f59e0b',
    low: '#10b981',
    safe: '#3b82f6'
  };
  return colors[riskLevel] || '#6b7280';
};

// Check if transaction is suspicious
export const isSuspiciousTransaction = (transaction, userHistory = {}) => {
  const riskScore = calculateRiskScore(transaction);
  const riskLevel = getRiskLevel(riskScore);
  
  // Additional checks based on user history
  const checks = {
    isHighAmount: transaction.amount > (userHistory.avgTransaction * 3),
    isUnusualLocation: !userHistory.commonCountries?.includes(transaction.country),
    isUnusualTime: new Date(transaction.timestamp).getHours() >= 22,
    isNewDevice: transaction.device === 'new'
  };
  
  const suspiciousFactors = Object.values(checks).filter(Boolean).length;
  
  return {
    isSuspicious: riskLevel === 'high' || suspiciousFactors >= 2,
    riskScore,
    riskLevel,
    factors: checks
  };
};