// Currency formatting
export const formatCurrency = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount);
};

// Date formatting
export const formatDate = (date, format = 'short') => {
  const dateObj = new Date(date);
  
  const options = {
    short: {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    },
    medium: {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    },
    long: {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    },
    time: {
      hour: '2-digit',
      minute: '2-digit'
    },
    datetime: {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }
  };

  return dateObj.toLocaleDateString('en-US', options[format] || options.short);
};

// Time ago formatting
export const formatTimeAgo = (date) => {
  const now = new Date();
  const past = new Date(date);
  const diffMs = now - past;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) {
    return 'just now';
  } else if (diffMins < 60) {
    return `${diffMins}m ago`;
  } else if (diffHours < 24) {
    return `${diffHours}h ago`;
  } else if (diffDays < 7) {
    return `${diffDays}d ago`;
  } else {
    return formatDate(date, 'short');
  }
};

// Risk level formatting
export const formatRiskLevel = (riskScore) => {
  if (riskScore >= 80) return 'High';
  if (riskScore >= 60) return 'Medium';
  if (riskScore >= 40) return 'Low';
  return 'Safe';
};

// Truncate text
export const truncateText = (text, maxLength = 50) => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

// Format file size
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

// Mask sensitive data
export const maskData = (data, type = 'email') => {
  switch (type) {
    case 'email':
      const [username, domain] = data.split('@');
      return `${username.charAt(0)}***@${domain}`;
    
    case 'creditCard':
      return data.replace(/\d(?=\d{4})/g, '*');
    
    case 'ssn':
      return '***-**-' + data.slice(-4);
    
    default:
      return data;
  }
};