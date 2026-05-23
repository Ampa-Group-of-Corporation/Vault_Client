import Helpers from "../../../utills/Helpers";

export const buildApplicationPayload = (formData) => {
  const payload = {
    ...formData,
    is_gst: formData?.is_gst === "yes" || formData?.is_gst === true,
    substitute_application:
      formData?.substitute_application === "yes" ||
      formData?.substitute_application === true,
    aadhar_no: formData?.aadhar_no?.replace(/\s/g, "") || "",
    lot_no: formData?.lot_no
      ? Helpers.formatLotId(formData.lot_no)
      : formData?.lot_no,
  };

  if (formData?.introducer_type === "employee") {
    payload.employee_name = formData.employee_name;
    payload.employee_share = formData.employee_share;
    payload.ref_code = formData.ref_code;
  }

  if (formData?.introducer_type === "agent") {
    payload.agent_name = formData.agent_name;
    payload.agent_commission = formData.agent_commission;
  }

  return Helpers.createFormData(payload);
};

export const buildEmployeePayload = (formData) => ({
  ...formData,
  aadhar_no: formData?.aadhar_no?.replace(/\s/g, "") || "",
  pan_number: formData?.pan_number?.toUpperCase() || "",
  email: formData?.email?.trim().toLowerCase() || "",
});

export const buildGroupPayload = (groupData) => ({
  duration: groupData?.duration,
  chit_id: groupData?.chit_id,
  amount: groupData?.amount,
  group_id: groupData?.group_id,
  bid_range: groupData?.bid_range,
  auction_time: groupData?.auction_time,
  is_transferfee: groupData?.is_transferfee,
  commencement_date: groupData?.commencement_date,
  first_auction_date: groupData?.commencement_date,
  next_auction_date: groupData?.next_auction_date,
});

export const buildTaxPayload = (taxData, groupData) => ({
  chit_id: groupData?.chit_id,
  group_id: groupData?.group_id,
  group_fee_amt: taxData?.group_fee_amt,
  transfer_fee_amt: taxData?.transfer_fee_amt,
  group_gst_amt: taxData?.group_gst_amt,
  transfer_gst_amt: taxData?.transfer_gst_amt,
  tax_announcement_date: taxData?.tax_announcement_date,
});

export const buildCollectionPayload = ({
  collectionDetails,
  editApplication,
  cashierExecutive,
}) => ({
  ...collectionDetails,
  applicant_id: editApplication?.applicant_id,
  chit_id: editApplication?.chit_id,
  lot_no: editApplication?.lot_no,
  receipt_no: editApplication?.receipt_no,
  cashier_executive: cashierExecutive,
});
