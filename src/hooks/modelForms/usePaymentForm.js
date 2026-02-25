import { useState } from "react";
import { useDispatch } from "react-redux";
import {
  createDynamicResource,
  fetchDynamicResource,
  updateDynamicResource,
} from "../../redux/resourceSlice";
import Helpers from "../../utills/Helpers";

export function usePaymentForm({ onClose, selectedData, setShowForm, role }) {
  const initialPaymentDetails = {
    trans_date: selectedData?.trans_date || "",
    mode_of_pay: selectedData?.mode_of_pay || "",
    cheque_bank_name: selectedData?.cheque_bank_name || "",
    cheque_no: selectedData?.cheque_no || "",
    cheque_date: selectedData?.cheque_date || "",
    paying_amount: selectedData?.paying_amount || "",
    cheque_issued_date: selectedData?.cheque_issued_date || "",
    is_cheque_handed:
      selectedData?.is_cheque_handed === true ? "yes" : "no" || "no",
  };
  const [paymentValue, setPaymentValue] = useState(initialPaymentDetails);
  const [errorValidation, setErrorValidation] = useState({});
  const dispatch = useDispatch();

  const handlePaymentChanges = (e) => {
    const { name, value } = e.target;
    setPaymentValue((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrorValidation((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      if (value && value.toString().trim() !== "") {
        delete updatedErrors[name];
      }
      return updatedErrors;
    });
  };
  const handleSubmitPayment = async () => {
    const payload = {
      trans_date: paymentValue?.trans_date,
      mode_of_pay: paymentValue?.mode_of_pay,
      ...(["Cheque", "NEFT"].includes(paymentValue?.mode_of_pay) && {
        cheque_no: Number(paymentValue?.cheque_no) || null,
        cheque_bank_name: paymentValue?.cheque_bank_name,
        cheque_date: paymentValue?.cheque_date,
      }),
      paying_amount:
        (selectedData?.prize_amount ?? 0) -
        ((selectedData?.company_commission * 18) / 100 ?? 0),
    };
    const { isValid, errorValidation } = Helpers.validateAllFields(payload);
    if (!isValid) {
      setErrorValidation(errorValidation);
      return;
    }
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "createPayment",
          params: {
            applicant_id: selectedData?.applicant_id,
          },
          data: payload,
        }),
      );
      if (response.payload.data.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllApplications",
          }),
        );
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllPaymentCharges",
          }),
        );
        onClose();
        setPaymentValue(initialPaymentDetails);
        setShowForm(false);
      }
    } catch (e) {
      console.error("Error creating payment:", e);
    }
  };

  const handleUpdatePayment = async () => {
    const prevPaymentValues = {
      ...(selectedData?.mode_of_pay === "Prize Money Adjustment" && {
        paying_amount: paymentValue?.paying_amount,
        trans_date: paymentValue?.trans_date,
        mode_of_pay: paymentValue?.mode_of_pay,
      }),
      ...(selectedData?.mode_of_pay !== "Prize Money Adjustment" && {
        ...paymentValue,
      }),
    };
    const payload = {
      ...prevPaymentValues,
      cheque_issued_date: paymentValue?.cheque_issued_date,
      is_cheque_handed: paymentValue?.is_cheque_handed === "yes" ? true : false,
    };
    if (paymentValue?.is_cheque_handed === "no") {
      Helpers.notifyInfo("Please set Cheque Handover to Yes.");
      return;
    }
    const { isValid, errorValidation } = Helpers.validateAllFields(payload);
    if (!isValid) {
      setErrorValidation(errorValidation);
      return;
    }
    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType: "updatePayment",
          params: {
            applicant_id: selectedData?.applicant_id,
            trans_id: selectedData.trans_id,
          },
          data: payload,
        }),
      );
      if (response?.payload.data.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllPaymentCharges",
          }),
        );
        onClose();
        setShowForm(false);
      }
    } catch (e) {
      console.error("Error updating payment:", e);
    }
  };

  const approvePayment = async () => {
    if (
      ["Assistant Manager-Payment", "Associates-Payment"].includes(role) &&
      !selectedData?.is_cheque_handed
    ) {
      Helpers.notifyInfo("Cheque handover is not completed by Collection Team");
      return;
    }
    if (
      role === "General Manager-Payment" &&
      !selectedData?.payment_first_approval
    ) {
      Helpers.notifyInfo(
        "First approval has not been initiated. Please contact the concerned department.",
      );
      return;
    }
    try {
      const resourceType =
        role === "General Manager-Payment"
          ? "finalApprovePayment"
          : "firstApprovePayment";

      const data =
        role === "General Manager-Payment"
          ? { payment_final_approval: true }
          : { payment_first_approval: true };

      const response = await dispatch(
        updateDynamicResource({
          resourceType,
          params: {
            applicant_id: selectedData?.applicant_id,
            trans_id: selectedData.trans_id,
          },
          data: data,
        }),
      );

      if (response?.payload?.data?.status === 200) {
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllPaymentCharges" }),
        );
        onClose();
        setShowForm(false);
      }
    } catch (e) {
      console.error(
        `${
          role === "General Manager-Payment" ? "final" : "first"
        } approval for payment failed:`,
        e,
      );
    }
  };

  const handlePaymentCancel = () => {
    onClose();
    setShowForm(false);
    setPaymentValue(initialPaymentDetails);
    setErrorValidation({});
  };
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  let handleSubmit;
  if (
    selectedData?.trans_id &&
    (role === "Cashier-Collection" || role === "Branch Manager-Collection")
  ) {
    handleSubmit = handleUpdatePayment;
  } else if (
    selectedData?.trans_id &&
    selectedData?.is_cheque_handed &&
    ["Assistant Manager-Payment", "Associates-Payment"].includes(role)
  ) {
    handleSubmit = async () => {
      await handleUpdatePayment();
      await delay(500);
      await approvePayment();
    };
  } else if (
    selectedData?.trans_id &&
    selectedData?.is_cheque_handed &&
    ["General Manager-Payment"].includes(role)
  ) {
    handleSubmit = approvePayment;
  } else if (
    !selectedData?.trans_id &&
    ["Assistant Manager-Payment", "Associates-Payment"].includes(role)
  ) {
    handleSubmit = handleSubmitPayment;
  }
  let actionLabel;
  if (
    selectedData?.trans_id &&
    !selectedData?.is_cheque_handed &&
    ["Cashier-Collection", "Branch Manager-Collection"].includes(role)
  ) {
    actionLabel = "Update";
  } else if (
    selectedData?.trans_id &&
    selectedData?.is_cheque_handed &&
    ["Assistant Manager-Payment", "Associates-Payment"].includes(role) &&
    !selectedData?.payment_first_approval
  ) {
    actionLabel = "First Approval";
  } else if (
    selectedData?.trans_id &&
    selectedData?.is_cheque_handed &&
    role === "General Manager-Payment" &&
    !selectedData?.payment_final_approval
  ) {
    actionLabel = "Final Approval";
  } else if (
    !selectedData?.trans_id &&
    ["Assistant Manager-Payment", "Associates-Payment"].includes(role)
  ) {
    actionLabel = "Save";
  } else {
    actionLabel = null;
  }

  return {
    paymentValue,
    actionLabel,
    handlePaymentChanges,
    handleSubmit,
    handlePaymentCancel,
    errorValidation,
  };
}
