export const validateRequiredFields = (data, requiredFields = []) =>
  requiredFields.reduce((errors, field) => {
    if (!data?.[field]) {
      errors[field] = true;
    }

    return errors;
  }, {});

export const hasValidationErrors = (errors) =>
  Object.values(errors).some(Boolean);

export const validateEmployeePayload = (employeeData) => {
  const errors = validateRequiredFields(employeeData, [
    "full_name",
    "mobile_no",
    "email",
    "emp_role",
  ]);

  if (
    employeeData?.email &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(employeeData.email)
  ) {
    errors.email = true;
  }

  if (
    employeeData?.pan_number &&
    !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(employeeData.pan_number)
  ) {
    errors.pan_number = true;
  }

  if (employeeData?.password && employeeData.password.length < 8) {
    errors.password = true;
  }

  return errors;
};

export const validateApplicationPayload = (applicationData) => {
  const requiredFields = [
    "full_name",
    "branch",
    "mobile_no",
    "chit_id",
    "lot_no",
  ];

  if (applicationData?.salutation !== "m/s") {
    requiredFields.push("aadhar_no");
  }

  if (applicationData?.is_gst === "yes") {
    requiredFields.push("gst_no");
  }

  return validateRequiredFields(applicationData, requiredFields);
};
