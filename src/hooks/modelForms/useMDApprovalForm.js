import { useDispatch } from "react-redux";
import {
  createDynamicResource,
  fetchDynamicResource,
  updateDynamicResource,
} from "../../redux/resourceSlice";
import { useState } from "react";

export function useMDApprovalForm({ onClose, selectedData }) {
  const initialMDApprovalDetails = {
    senior_consent_letter: "",
    admin_consent_letter: "",
    payment_consent:"",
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
    const payload = {
      consent_letter: approvalValues.senior_consent_letter,
      applicant_id: selectedData?.applicant_id,
    };
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "mdConsentForm",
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
      }
    } catch (error) {
      console.error("An error occurred:", error);
    }
  };

  const handleCeoApproval = async () => {
    const payload = {
      [selectedData?.[1] === "Payment" ? "md_consent_reply" : "md_consent"]:
        approvalValues.admin_consent_letter,
      is_consent_approved: true,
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
                ? "getPaymentConsentForm"
                : "getConsentForm",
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

  const handleConsentSubmit = async () => {
    const payload = {
      payment_consent: consetForm?.payment_consent,
    };
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: `mdPaymentConsentForm`,
          data: payload,
          params: {
            applicant_id: selectedData?.applicant_id,
          },
        })
      ).unwrap();
      if (response?.data?.status === 200) {
        onClose();
        setConsentForm({
          payment_consent: "",
        });
      }
    } catch (error) {
      console.error("Error creating payment consent:", error);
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
