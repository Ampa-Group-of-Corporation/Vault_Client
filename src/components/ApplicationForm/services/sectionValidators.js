export const SECTION_VALIDATORS = {

  group_basic_details: (state) => {
    const errors = {};
    if (!state?.branch)            errors.branch            = "Branch is required";
    if (!state?.chit_id)           errors.chit_id           = "Chit ID is required";
    if (!state?.commencement_date) errors.commencement_date = "Commencement date is required";
    // if (!state?.termination_date) errors.termination_date = "Termination date is required";
    return errors;
  },

  tax_details: (state) => {
    const errors = {};
    // if (!state?.tax_announcement_date)
    //   errors.tax_announcement_date = "Tax Announcement Date is Required";
    if (!state?.group_fee_amt)
      errors.group_fee_amt = "Group Fee is required";
    if (!state?.group_gst_amt)
      errors.group_gst_amt = "GST for Group Fee is required";
    return errors;
  },

//   auction_details: (state) => {
//     const errors = {};
//     if (!state?.auction_time)      errors.auction_time      = "Auction time is required";
//     if (!state?.next_auction_date) errors.next_auction_date = "Next Auction Date is Required";
//     return errors;
//   },

  group_roc_details: (state) => {
    const errors = {};
    if (!state?.registration_office_name)
      errors.registration_office_name = "Registration Office is required";
    if (!state?.nearest_police_station)
      errors.nearest_police_station = "Nearest Police Station is required";
    if (!state?.pso_no)            errors.pso_no            = "PSO No is required";
    if (!state?.pso_date)          errors.pso_date          = "PSO Date is Required";
    if (!state?.registration_no)   errors.registration_no   = "Registration No is required";
    if (!state?.registration_date) errors.registration_date = "Registration Date is Required";
    return errors;
  },

  applicant_details: (state) => {
    const errors = {};
    if (!state?.name)      errors.name      = "Applicant name is required";
    if (!state?.mobile_no) errors.mobile_no = "Mobile number is required";
    return errors;
  },

  surety_details: (state) => {
    const errors = {};
    if (!state?.surety_name) errors.surety_name = "Surety name is required";
    return errors;
  },

  payment_details: (state) => {
    const errors = {};
    if (!state?.payment_mode) errors.payment_mode = "Payment mode is required";
    return errors;
  },
};

export const getStateSliceForSection = ({
  selected,
  editGroupCreation,
  taxData,
  editApplication,
  finalPaymentSurety,
  newApplicationForm,
  rocData,
}) => {
  switch (selected) {
    case "group_basic_details": return editGroupCreation;
    case "tax_details":         return taxData;
    case "auction_details":     return editGroupCreation;
    case "group_roc_details":   return rocData;
    case "surety_details":      return finalPaymentSurety;
    case "payment_details":
    case "applicant_details":   return editApplication || newApplicationForm;
    default:                    return newApplicationForm;
  }
};

export const validateSection = (selected, stateSlices) => {
  const validator = SECTION_VALIDATORS[selected];

  if (!validator) return { isValid: true, errors: {} };

  const stateSlice = getStateSliceForSection({ selected, ...stateSlices });
  const errors     = validator(stateSlice);
  const isValid    = Object.keys(errors).length === 0;

  return { isValid, errors };
};