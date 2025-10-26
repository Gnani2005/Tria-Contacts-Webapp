export const validateEmail = (email) => {
  if (!email) return null; // Email is optional
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone) => {
  if (!phone) return null; // Phone is optional
  const phoneRegex = /^[\d\s\+\-()]+$/;
  return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 7;
};

export const validateName = (name) => {
  return name.trim().length > 0;
};

export const validateContactInfo = (email, phone) => {
  // At least email or phone must be provided
  const hasEmail = email && email.trim().length > 0;
  const hasPhone = phone && phone.trim().length > 0;
  return hasEmail || hasPhone;
};
