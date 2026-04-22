export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validatePhone(phone) {
  return /^[+]?[\d\s\-().]{7,15}$/.test(phone);
}

export function validateUrl(url) {
  if (!url) return true; // optional
  try {
    new URL(url.startsWith('http') ? url : `https://${url}`);
    return true;
  } catch {
    return false;
  }
}

export function validatePersonal(data) {
  const errors = {};
  if (!data.name?.trim()) errors.name = 'Full name is required';
  if (!data.email?.trim()) errors.email = 'Email is required';
  else if (!validateEmail(data.email)) errors.email = 'Enter a valid email address';
  if (!data.phone?.trim()) errors.phone = 'Phone number is required';
  else if (!validatePhone(data.phone)) errors.phone = 'Enter a valid phone number';
  if (!data.location?.trim()) errors.location = 'Location is required';
  if (!data.jobTitle?.trim()) errors.jobTitle = 'Job title is required';
  if (data.linkedin && !validateUrl(data.linkedin)) errors.linkedin = 'Enter a valid LinkedIn URL';
  if (data.github && !validateUrl(data.github)) errors.github = 'Enter a valid GitHub URL';
  return errors;
}

export function validateEducation(item) {
  const errors = {};
  if (!item.degree?.trim()) errors.degree = 'Degree is required';
  if (!item.school?.trim()) errors.school = 'School name is required';
  if (!item.startYear) errors.startYear = 'Start year is required';
  return errors;
}

export function validateExperience(item) {
  const errors = {};
  if (!item.company?.trim()) errors.company = 'Company name is required';
  if (!item.role?.trim()) errors.role = 'Job role is required';
  if (!item.startDate) errors.startDate = 'Start date is required';
  return errors;
}

export function isStepValid(stepId, data) {
  switch (stepId) {
    case 'personal': return Object.keys(validatePersonal(data.personal)).length === 0;
    case 'objective': return data.objective.text.trim().length > 20;
    case 'education': return data.education.length > 0;
    case 'skills': return data.skills.length >= 3;
    case 'projects': return data.projects.length > 0;
    case 'experience': return data.experience.length > 0;       // checkmark only when added
    case 'certifications': return data.certifications.length > 0; // checkmark only when added
    default: return false;
  }
}
