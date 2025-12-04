exports.isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

exports.isValidPassword = (password) => {
  if (password.length < 8) {
    return false;
  }
  
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecialChar = /[@$!%*?&]/.test(password);
  
  return hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar;
};

exports.isValidPhone = (phone) => {
  const phoneRegex = /^\+?[1-9]\d{1,14}$/;
  return phoneRegex.test(phone);
};

exports.isValidCurrency = (currency) => {
  return ['PLN', 'EUR', 'USD', 'GBP', 'CHF'].includes(currency);
};

exports.isValidAmount = (amount, min = 0, max = Infinity) => {
  const num = parseFloat(amount);
  return !isNaN(num) && num >= min && num <= max;
};

exports.isValidDate = (dateString) => {
  const date = new Date(dateString);
  return date instanceof Date && !isNaN(date);
};

exports.isValidTransactionType = (type) => {
  return ['DEPOSIT', 'BUY', 'SELL'].includes(type);
};

exports.sanitizeString = (str) => {
  if (typeof str !== 'string') {
    return '';
  }
  
  return str.trim().replace(/[<>]/g, '');
};

exports.validateRegisterData = (data) => {
  const errors = [];
  
  if (!data.email || !this.isValidEmail(data.email)) {
    errors.push('Invalid email format');
  }
  
  if (!data.password || !this.isValidPassword(data.password)) {
    errors.push('Password must be at least 8 characters and contain uppercase, lowercase, number and special character');
  }
  
  if (!data.firstName || data.firstName.length < 2) {
    errors.push('First name must be at least 2 characters');
  }
  
  if (!data.lastName || data.lastName.length < 2) {
    errors.push('Last name must be at least 2 characters');
  }
  
  if (!data.phone || !this.isValidPhone(data.phone)) {
    errors.push('Invalid phone number format');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
};

exports.validateDepositData = (data) => {
  const errors = [];
  
  if (!this.isValidAmount(data.amount, 10, 50000)) {
    errors.push('Amount must be between 10 and 50,000 PLN');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
};

exports.validateExchangeData = (data, type) => {
  const errors = [];
  
  if (!this.isValidCurrency(data.currency)) {
    errors.push('Invalid currency code');
  }
  
  if (type === 'BUY') {
    if (!this.isValidAmount(data.amountPLN, 10, 100000)) {
      errors.push('Amount must be between 10 and 100,000 PLN');
    }
  } else if (type === 'SELL') {
    if (!this.isValidAmount(data.amount, 0.01)) {
      errors.push('Amount must be greater than 0');
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
};