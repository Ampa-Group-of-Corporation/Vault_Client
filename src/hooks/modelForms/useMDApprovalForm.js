import { useDispatch } from "react-redux";
import {
  createDynamicResource,
  fetchDynamicResource,
  updateDynamicResource,
} from "../../redux/resourceSlice";
import { useState } from "react";
import Helpers from "../../utills/Helpers";

export function useMDApprovalForm({
  onClose,
  selectedData,
  setShowForm,
  label,
}) {
  const initialMDApprovalDetails = {
    senior_consent_letter: "",
    admin_consent_letter: "",
    payment_consent: "",
    open: false,
  };
  const [approvalValues, setApprovalValues] = useState(
    initialMDApprovalDetails
  );
  const dispatch = useDispatch();

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setApprovalValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleOpen = () => {
    setApprovalValues((prev) => ({
      ...prev,
      open: !approvalValues.open,
    }));
  };

  const handleForwardToCeo = async () => {
    if (
      label === "Payment"
        ? !Boolean(approvalValues.payment_consent)
        : !Boolean(approvalValues.senior_consent_letter)
    ) {
      Helpers.notifyError("Please Fill the Consent Form Letter...");
      return;
    }
    const payload = {
      ...(label === "Payment"
        ? { payment_consent: approvalValues?.payment_consent }
        : {
            consent_letter: approvalValues?.senior_consent_letter,
            applicant_id: selectedData?.applicant_id,
          }),
    };
    const resourceType =
      label === "Payment" ? "mdPaymentConsentForm" : "mdConsentForm";
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: resourceType,
          params: {
            applicant_id: selectedData?.applicant_id,
          },
          data: payload,
        })
      );
      if (response.payload?.data?.status === 200) {
        onClose();
        await fetchDynamicResource({
          resourceType: "getAllApplications",
        });
        setShowForm(false);
        setApprovalValues(initialMDApprovalDetails);
      }
    } catch (error) {
      console.error("An error occurred:", error);
    }
  };

  const handleCeoApproval = async (value) => {
    if (!Boolean(approvalValues.admin_consent_letter)) {
      Helpers.notifyError("Please Fill the Consent Form Letter...");
      return;
    }
    const payload = {
      [selectedData?.[1] === "Payment" ? "md_consent_reply" : "md_consent"]:
        approvalValues.admin_consent_letter,
      is_consent_approved: value,
    };
    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType:
            selectedData?.[1] === "Payment"
              ? "mdPaymentConsentReply"
              : "mdConsentReply",
          params: {
            applicant_id: selectedData?.[0]?.applicant_id,
          },
          data: payload,
        })
      );
      if (response.payload?.data?.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType:
              selectedData?.[1] === "Payment"
                ? "getAllPaymentConsent"
                : "getAllApplicationConsent",
            params: {
              applicant_id: selectedData?.[0]?.applicant_id,
            },
          })
        );
        onClose();
      }
    } catch (error) {
      console.error("An error occurred:", error);
    }
  };

  const handleClearForm = () => {
    setApprovalValues(initialMDApprovalDetails);
    onClose();
  };

  return {
    approvalValues,
    selectedData,
    handleFormChange,
    handleForwardToCeo,
    handleClearForm,
    handleOpen,
    handleCeoApproval,
  };
}
