import { toast } from "react-toastify";

const predefinedRules = {
  spouse_name: {
    label: "Spouse Name",
    requiredCondition: (data) =>
      data.maritalStatus === "married" || data.maritalStatus === "widowed",
    customMessage: "Spouse name is required for Married or Widowed status",
    sanitize: (value) => value?.trim().replace(/[^a-zA-Z\s]/g, ""),
    maxLength: 50,
  },

  aadhar_no: {
    label: "Aadhar Number",
    length: 12,
    displayLength: 14,
    pattern: /^\d{12}$/,
    sanitize: (value) => value?.replace(/\D/g, ""),
    format: (value) => value?.replace(/(\d{4})(\d{4})(\d{4})/, "$1 $2 $3"),
    customMessage: "Aadhar number must be exactly 12 digits",
  },

  mobile_no: {
    label: "Mobile Number",
    length: 10,
    pattern: /^[6-9]\d{9}$/,
    sanitize: (value) => value?.replace(/\D/g, ""),
    customMessage: "Mobile number must start with 6, 7, 8, or 9 and must be exactly 10 digits",
  },

  alt_mobile_no: {
    label: "Alternate Mobile Number",
    length: 10,
    pattern: /^[6-9]\d{9}$/,
    sanitize: (value) => value?.replace(/\D/g, ""),
    customMessage: "Alternate mobile number must start with 6, 7, 8, or 9 and must be exactly 10 digits",
  },

  nominee_contact: {
    label: "Nominee Mobile Number",
    length: 10,
    pattern: /^[6-9]\d{9}$/,
    sanitize: (value) => value?.replace(/\D/g, ""),
    customMessage: "Nominee mobile number must start with 6, 7, 8, or 9 and must be exactly 10 digits",
  },

  email: {
    label: "Email",
    pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    sanitize: (value) => value?.toLowerCase().trim(),
    customMessage: "Please enter a valid email address",
    maxLength: 100,
  },

  pan_number: {
    label: "PAN Number",
    pattern: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
    length: 10,
    sanitize: (value) => value?.toUpperCase().replace(/[^A-Z0-9]/g, ""),
    customMessage: "PAN must be in format: ABCDE1234F",
  },

  smart_card_no: {
    label: "Smart Card Number",
    length: 12,
    pattern: /^\d{12}$/,
    sanitize: (value) => value?.replace(/\D/g, ""),
    customMessage: "Smart Card number must be exactly 12 digits",
  },

  pincode: {
    label: "Pincode",
    length: 6,
    pattern: /^\d{6}$/,
    sanitize: (value) => value?.replace(/\D/g, ""),
    customMessage: "Pincode must be exactly 6 digits",
  },
};

const useValidation = () => {
  const validateAndSanitizeData = (
    data,
    fieldsToValidate = [],
    extraData = {}
  ) => {
    const sanitizedData = { ...data };
    const validationErrors = [];

    for (const field of fieldsToValidate) {
      const rule = predefinedRules[field];
      if (!rule) continue;

      let value = data[field] || "";

      if (rule.sanitize) {
        value = rule.sanitize(value);
        sanitizedData[field] = value;
      }

      const isRequired =
        typeof rule.requiredCondition === "function"
          ? rule.requiredCondition({ ...data, ...extraData })
          : rule.requiredCondition !== false;

      if (isRequired && !value) {
        validationErrors.push({
          field,
          message: rule.customMessage || `${rule.label} is required`,
        });
        continue;
      }

      if (!value && !isRequired) continue;

      if (rule.pattern && !rule.pattern.test(value)) {
        validationErrors.push({
          field,
          message: rule.customMessage || `${rule.label} format is invalid`,
        });
        continue;
      }

      if (rule.length && value.length !== rule.length) {
        validationErrors.push({
          field,
          message:
            rule.customMessage ||
            `${rule.label} must be exactly ${
              rule.displayLength || rule.length
            } characters`,
        });
        continue;
      }

      if (rule.maxLength && value.length > rule.maxLength) {
        validationErrors.push({
          field,
          message: `${rule.label} cannot exceed ${rule.maxLength} characters`,
        });
        continue;
      }

      if (rule.format) {
        sanitizedData[field] = rule.format(value);
      }
    }

    return {
      isValidation: validationErrors.length === 0,
      sanitizedData,
      errors: validationErrors,
    };
  };

  const validateSingleField = (fieldName, value, contextData = {}) => {
    return validateAndSanitizeData(
      { [fieldName]: value, ...contextData },
      [fieldName],
      contextData
    );
  };

  const showValidationErrors = (errors) => {
    errors.forEach((error) => {
      toast.error(error.message);
    });
  };

  return {
    validateAndSanitizeData,
    validateSingleField,
    showValidationErrors,
    validationRules: predefinedRules,
  };
};

export default useValidation;
