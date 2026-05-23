export const validateAndSanitizeInput = (inputs) => {
  const errors = [];
  const sanitized = {};

  if (inputs.emp_id) {
    const empId = inputs.emp_id.toString().trim();
    if (!/^\d{1,10}$/.test(empId)) {
      errors.push("Employee ID must be 1-10 digits only");
    } else {
      sanitized.emp_id = `EMP_MFC_${empId}`;
    }
  } else {
    errors.push("Employee ID is required");
  }

  if (inputs.pwd) {
    const pwd = inputs.pwd.trim();
    if (pwd.length < 8) {
      errors.push("Password must be at least 8 characters");
    } else if (pwd.length > 15) {
      errors.push("Password too long");
    } else {
      sanitized.pwd = pwd;
    }
  } else {
    errors.push("Password is required");
  }

  return {
    isValid: errors.length === 0,
    errors,
    sanitized,
  };
};
