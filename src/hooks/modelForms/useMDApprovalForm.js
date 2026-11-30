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
    md_consent: "",
    md_consent_reply: "",
    payment_consent: "",
    open: false,
  };
  const [approvalValues, setApprovalValues] = useState(
    initialMDApprovalDetails,
  );
  const [errorValidation, setErrorValidation] = useState({});
  const dispatch = useDispatch();

  const filterdSelectedData = Array.isArray(selectedData)
    ? selectedData?.[0]
    : selectedData;

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setErrorValidation((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      if (value && value.toString().trim() !== "") {
        delete updatedErrors[name];
      }
      return updatedErrors;
    });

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
    console.log("click....");
    const payload = {
      ...(label === "Payment"
        ? { payment_consent: approvalValues?.payment_consent }
        : {
            consent_letter: approvalValues?.consent_letter,
            applicant_id: filterdSelectedData?.applicant_id,
          }),
    };
    const { isValid, errorValidation } = Helpers.validateAllFields(payload);
    if (!isValid) {
      setErrorValidation(errorValidation);
      return;
    }
    const resourceType =
      label === "Payment" ? "mdPaymentConsentForm" : "mdConsentForm";
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: resourceType,
          params: {
            applicant_id: filterdSelectedData?.applicant_id,
          },
          data: payload,
        }),
      );
      if (response.payload?.data?.status === 200) {
        onClose();
        // await dispatch (fetchDynamicResource({
        //   resourceType: "getAllApplicationDetails",
        // }));
        if (label === "Payment") {
          await dispatch(
            fetchDynamicResource({
              resourceType: "getAllPaymentConsent",
            }),
          );
        } else {
          await dispatch(
            fetchDynamicResource({
              resourceType: "getAllApplicationConsent",
            }),
          );
        }
        setShowForm(false);
        setApprovalValues(initialMDApprovalDetails);
      }
    } catch (error) {
      console.error("An error occurred:", error);
    }
  };
  const handleCeoApproval = async (value) => {
    const consentField =
      selectedData?.[1] === "Payment" ? "md_consent_reply" : "md_consent";

    const payload = {
      [consentField]: approvalValues?.[consentField],
      is_consent_approved: value,
    };

    const { isValid, errorValidation } = Helpers.validateAllFields(payload);
    if (!isValid) {
      setErrorValidation(errorValidation);
      return;
    }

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
          successMessage: `MD Consent Form ${
            value ? "approved" : "rejected"
          } successfully for ${
            selectedData?.[1] === "Payment" ? "Payment" : "Application"
          }.`,
        }),
      );
      if (response.payload?.data?.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType:
              selectedData?.[1] === "Payment"
                ? "getAllPaymentConsent"
                : "getAllApplicationConsent",
          }),
        );
        onClose();
        setShowForm();
      }
    } catch (error) {
      console.error("An error occurred:", error);
    }
  };

  const handleClearForm = () => {
    setApprovalValues(initialMDApprovalDetails);
    onClose();
    setErrorValidation({});
  };

  return {
    approvalValues,
    selectedData,
    handleFormChange,
    handleForwardToCeo,
    handleClearForm,
    handleOpen,
    handleCeoApproval,
    errorValidation,
  };
}
