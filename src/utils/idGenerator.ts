export const generateReferralId = (): string => {
  const timestamp = Date.now().toString(36);
  const randomPart = Math.random().toString(36).substring(2, 8).toUpperCase();
  const datePart = new Date().getFullYear().toString().slice(-2);
  
  return `MED${datePart}${timestamp.toUpperCase()}${randomPart}`;
};

export const generatePatientId = (): string => {
  const timestamp = Date.now().toString(36);
  const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();
  
  return `PAT${timestamp.toUpperCase()}${randomPart}`;
};

export const validateReferralId = (id: string): boolean => {
  const pattern = /^MED\d{2}[A-Z0-9]{6,}[A-Z0-9]{6}$/;
  return pattern.test(id);
};