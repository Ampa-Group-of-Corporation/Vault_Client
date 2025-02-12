import { toast } from "react-toastify";

const predefinedRules = {
    spouse_name: {
      label: "Spouse Name",
      requiredCondition: (data) => data.selectedStatus === "married" || data.selectedStatus === "widowed",
      customMessage:
        "Spouse name is required for Married or Widowed marital status",
    },
    aadhar_no: { label: "Aadhar Number", length: 14, userLength: 12 },
    mobile_no: { label: "Mobile No", length: 10 },
    alt_mobile_no: { label: "Alt Mobile no", length: 10 },
    nominee_contact: { label: "Nominee Mobile no", length: 10 },
    smart_card_no : { label : "Smart Card no", length : 12},
    email: {
      label: "Email",
      regex:
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      customMessage: "Please enter a valid email address",
    },
    pan_number: {
      label: "PAN Number",
      regex: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
      length: 10,
      customMessage: "PAN Card must be exactly 10 characters",
    },
    pincode: { label: "Pincode", length: 6 },
};

const useValidation = () => {
  const validationData  = (data, fieldsToValidate = [], extraData = {}) => {
    for (const field of fieldsToValidate) {
      const rule = predefinedRules[field];
      console.log(rule,"rule");
      if (!rule) continue;
      const value = data[field] || "";

      const isRequired =
      typeof rule.requiredCondition === "function"
        ? rule.requiredCondition({ ...data, ...extraData }) 
        : rule.requiredCondition;

      if (isRequired && !value) {
        toast.error(rule.customMessage || `${rule.label} is required`);
        return false;
      }
      if (rule.regex && !rule.regex.test(value)) {
        toast.error(rule.customMessage || `${rule.label} is not valid`);
        return false;
      }
      if (rule.length && value.length !== rule.length) {
        toast.error(
          rule.customMessage ||
            `${rule.label} must be ${rule.userLength || rule.length} digits`
        );
        return false;
      }
    }
    return true;
  };

  return { validationData  };

};

export default useValidation;
