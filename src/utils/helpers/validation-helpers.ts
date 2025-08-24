interface LengthOptions {
  min?: number;
  max?: number;
}

interface ValidationError {
  field: string;
  message: string;
}

export const isEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isPhoneNumber = (phone: string): boolean => {
  const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{4,6}$/;
  return phoneRegex.test(phone);
};

export const isURL = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch (error) {
    return false;
  }
};

export const isAlphanumeric = (str: string): boolean => {
  return /^[a-zA-Z0-9]+$/.test(str);
};

export const isNumeric = (str: string): boolean => {
  return /^\d+$/.test(str);
};

export const isDateString = (dateString: string): boolean => {
  const date = new Date(dateString);
  return !isNaN(date.getTime());
};

export const isEmpty = (value: any): boolean => {
  return value === undefined || 
         value === null || 
         (typeof value === 'string' && value.trim() === '') ||
         (Array.isArray(value) && value.length === 0) ||
         (typeof value === 'object' && Object.keys(value).length === 0);
};

export const isLength = (str: string, options: LengthOptions = {}): boolean => {
  const { min = 0, max } = options;
  const length = str ? str.length : 0;
  return length >= min && (max === undefined || length <= max);
};

export const sanitizeInput = (input: any): any => {
  if (typeof input !== 'string') return input;
  return input.trim().replace(/[<>]/g, '');
};

export const validateRequired = (fields: string[], data: Record<string, any>): ValidationError[] => {
  const errors: ValidationError[] = [];
  fields.forEach(field => {
    if (isEmpty(data[field])) {
      errors.push({
        field,
        message: `${field} is required`
      });
    }
  });
  return errors;
};