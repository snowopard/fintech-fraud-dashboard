// Email validation
export const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

// Password validation
export const isValidPassword = (password) => {
  // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  return regex.test(password);
};

// Credit card validation (Luhn algorithm)
export const isValidCreditCard = (cardNumber) => {
  const cleaned = cardNumber.replace(/\D/g, '');
  
  if (cleaned.length < 13 || cleaned.length > 19) {
    return false;
  }
  
  let sum = 0;
  let isEven = false;
  
  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned.charAt(i), 10);
    
    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }
    
    sum += digit;
    isEven = !isEven;
  }
  
  return sum % 10 === 0;
};

// Currency validation
export const isValidCurrency = (amount, currency = 'USD') => {
  const amountNum = parseFloat(amount);
  
  if (isNaN(amountNum) || amountNum <= 0) {
    return false;
  }
  
  // Check decimal places based on currency
  const decimalPlaces = {
    'USD': 2,
    'EUR': 2,
    'JPY': 0,
    'GBP': 2
  };
  
  const maxDecimals = decimalPlaces[currency] || 2;
  const decimalCount = (amount.toString().split('.')[1] || '').length;
  
  return decimalCount <= maxDecimals;
};

// Date validation
export const isValidDate = (date) => {
  const dateObj = new Date(date);
  return dateObj instanceof Date && !isNaN(dateObj);
};

// Required field validation
export const validateRequired = (value) => {
  return value !== undefined && value !== null && value.toString().trim() !== '';
};

// Length validation
export const validateLength = (value, min = 0, max = Infinity) => {
  const length = value?.toString().length || 0;
  return length >= min && length <= max;
};

// Pattern validation
export const validatePattern = (value, pattern) => {
  const regex = new RegExp(pattern);
  return regex.test(value);
};

// Form validation helper
export const validateForm = (formData, rules) => {
  const errors = {};
  
  Object.keys(rules).forEach((field) => {
    const value = formData[field];
    const fieldRules = rules[field];
    
    fieldRules.forEach((rule) => {
      if (rule.required && !validateRequired(value)) {
        errors[field] = rule.message || `${field} is required`;
        return;
      }
      
      if (rule.minLength && !validateLength(value, rule.minLength)) {
        errors[field] = rule.message || `${field} must be at least ${rule.minLength} characters`;
        return;
      }
      
      if (rule.maxLength && !validateLength(value, 0, rule.maxLength)) {
        errors[field] = rule.message || `${field} must be at most ${rule.maxLength} characters`;
        return;
      }
      
      if (rule.pattern && !validatePattern(value, rule.pattern)) {
        errors[field] = rule.message || `${field} is invalid`;
        return;
      }
      
      if (rule.validate && !rule.validate(value)) {
        errors[field] = rule.message || `${field} is invalid`;
      }
    });
  });
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};