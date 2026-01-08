export const validatePhoneNumber = (phone: string, countryCode: string): boolean => {
  const cleaned = phone.replace(/\D/g, '');
  
  if (countryCode === '+91') {
    return cleaned.length === 10 && /^[6-9]\d{9}$/.test(cleaned);
  }
  
  if (countryCode === '+1') {
    return cleaned.length === 10;
  }
  
  return cleaned.length >= 8 && cleaned.length <= 15;
};

export const validateOTP = (otp: string): boolean => {
  return /^\d{6}$/.test(otp);
};

export const validateEmail = (email: string): boolean => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const validateRequired = (value: string): boolean => {
  return value.trim().length > 0;
};

export const validateMinLength = (value: string, minLength: number): boolean => {
  return value.trim().length >= minLength;
};

export const validatePrice = (price: string): boolean => {
  const num = parseFloat(price);
  return !isNaN(num) && num > 0;
};

export const validateStock = (stock: string): boolean => {
  const num = parseInt(stock, 10);
  return !isNaN(num) && num >= 0;
};


