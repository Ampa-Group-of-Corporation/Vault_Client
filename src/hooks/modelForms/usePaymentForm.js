import { useState } from "react";
import { useDispatch } from "react-redux";
import {
  createDynamicResource,
  fetchDynamicResource,
  updateDynamicResource,
} from "../../redux/resourceSlice";
import Helpers from "../../utills/Helpers";
import { useLocation } from "react-router-dom";
import { toast } from "react-toastify";

export function usePaymentForm({
  onClose,
  selectedData,
  setShowForm,
  role,
  update,
  employee,
  dropDownData,
}) {
  const initialPaymentDetails = {
    trans_date: selectedData?.trans_date || "",
    mode_of_pay: selectedData?.mode_of_pay || "",
    cheque_bank_name: selectedData?.cheque_bank_name || "",
    cheque_no: selectedData?.cheque_no || "",
    cheque_date: selectedData?.cheque_date || "",
    paying_amount:
      selectedData?.paying_amount || selectedData?.final_amount_to_pay || "",
    cheque_issued_date: selectedData?.cheque_issued_date || "",
    is_cheque_handed:
      selectedData?.is_cheque_handed === true ? "yes" : "no" || "no",
    settlement_status: selectedData?.settlement_status || "",
    withdrawan_date: selectedData?.withdrawan_date || "",
    cheque_issued_by: employee || "",
    // chit_id: selectedData?.chit_id || "",
    // lot_no: selectedData?.lot_no || "",
  };
  const [paymentValue, setPaymentValue] = useState(initialPaymentDetails);
  const [errorValidation, setErrorValidation] = useState({});
  const [getLotList, setGetLotList] = useState([]);
  const dispatch = useDispatch();
  const { pathname } = useLocation();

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

  // const handlePaymentChanges = (e) => {
  //   const { name, value } = e.target;

  //   let updatedValue = { ...paymentValue, [name]: value };

  //   if (name === "chit_id") {
  //     const filteredApplications = dropDownData?.[1]?.filter(
  //       (app) => app.chit_id === value && app.lot_no !== "MFC-00",
  //     );

  //     setGetLotList(
  //       filteredApplications?.map((app, index) => ({
  //         id: index + 1,
  //         name: `${app.full_name} (${app.lot_no})`,
  //       })) || [],
  //     );

  //     updatedValue.lot_no = ""; // reset lot_no safely
  //   }

  //   setPaymentValue(updatedValue);

  //   setErrorValidation((prevErrors) => {
  //     const updatedErrors = { ...prevErrors };

  //     if (value && value.toString().trim() !== "") {
  //       delete updatedErrors[name];
  //     }

  //     return updatedErrors;
  //   });
  // };

  const isRemoval = pathname === "/suit/removal/payment";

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
          ((selectedData?.company_commission * 18) / 100 ?? 0) ||
        selectedData?.final_amount_to_pay,
    };
    const { isValid, errorValidation } = Helpers.validateAllFields(payload);
    if (!isValid) {
      setErrorValidation(errorValidation);
      return;
    }

    const createApiName = isRemoval
      ? "createRemovalSettlement"
      : "createPayment";

    const getApiName = isRemoval
      ? "getAllRemovedApplication"
      : "getAllPaymentCharges";
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: createApiName,
          params: {
            applicant_id: selectedData?.applicant_id,
            chit_id: selectedData?.chit_id,
            lot_no: selectedData?.lot_no,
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
            resourceType: getApiName,
          }),
        );
        onClose();
        setPaymentValue(initialPaymentDetails);
        setShowForm(false);
        update();
      }
    } catch (e) {
      console.error("Error creating payment:", e);
    }
  };

  const handleUpdatePayment = async () => {
    const {
      withdrawan_date,
      settlement_status,
      cheque_issued_by,
      ...restData
    } = paymentValue;

    const payload = {
      ...restData,
      cheque_issued_date: paymentValue?.cheque_issued_date,
      is_cheque_handed: paymentValue?.is_cheque_handed === "yes" ? true : false,
      ...(selectedData?.cheque_issued_by == null && {
        cheque_issued_by: paymentValue?.cheque_issued_by,
      }),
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

    const updateApiName = isRemoval
      ? "updateRemovalSettlement"
      : "updatePayment";

    const getApiName = isRemoval
      ? "getAllRemovedApplication"
      : "getAllPaymentCharges";

    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType: updateApiName,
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
            resourceType: getApiName,
          }),
        );
        onClose();
        setShowForm(false);
        update();
      }
    } catch (e) {
      console.error("Error updating payment:", e);
    }
  };

  const needsFinalApproval = isRemoval
    ? !selectedData?.settlement_approval
    : !selectedData?.payment_final_approval;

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
      !selectedData?.payment_first_approval &&
      !isRemoval
    ) {
      Helpers.notifyInfo(
        "First approval has not been initiated. Please contact the concerned member.",
      );
      return;
    }
    try {
      let approveAPI;
      let approvePayload;

      if (isRemoval && role === "General Manager-Payment") {
        approveAPI = "approveSettlement";
        approvePayload = { settlement_approval: true };
      } else if (role === "General Manager-Payment") {
        approveAPI = "finalApprovePayment";
        approvePayload = { payment_final_approval: true };
      } else {
        approveAPI = "firstApprovePayment";
        approvePayload = { payment_first_approval: true };
      }

      const response = await dispatch(
        updateDynamicResource({
          resourceType: approveAPI,
          params: {
            applicant_id: selectedData?.applicant_id,
            trans_id: selectedData?.trans_id,
          },
          data: approvePayload,
        }),
      );

      if (response?.payload?.data?.status === 200) {
        if (isRemoval) {
          await dispatch(
            fetchDynamicResource({
              resourceType: "getAllRemovedApplication",
            }),
          );
        } else {
          await dispatch(
            fetchDynamicResource({
              resourceType: "getAllPaymentCharges",
            }),
          );
        }
        onClose();
        setShowForm(false);
      }
    } catch (e) {
      let approvalType;
      if (isRemoval && role === "General Manager-Payment") {
        approvalType = "settlement";
      } else if (role === "General Manager-Payment") {
        approvalType = "final";
      } else {
        approvalType = "first";
      }
      console.error(`${approvalType} approval failed:`, e);
    }
  };

  const handleCompletePayment = async () => {
    if (paymentValue?.settlement_status !== "Settlement Completed") {
      Helpers.notifyError(
        "Cannot update payment. Please set Settlement Status → Settlement Completed.",
      );
      return;
    }
    const payload = {
      withdrawan_date: paymentValue?.withdrawan_date,
      settlement_status: paymentValue?.settlement_status,
    };
    const { isValid, errorValidation } = Helpers.validateAllFields(payload);
    if (!isValid) {
      setErrorValidation(errorValidation);
      return;
    }
    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType: "completeSettlement",
          params: {
            applicant_id: selectedData?.applicant_id,
            trans_id: selectedData?.trans_id,
          },
          data: payload,
        }),
      );
      if (response?.payload.data.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllRemovedApplication",
          }),
        );
        setShowForm(false);
        onClose();
      }
    } catch (e) {
      console.log(e, "something went wrong");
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
      if (!isRemoval) {
        await delay(500);
        await approvePayment();
      }
    };
  } else if (
    selectedData?.trans_id &&
    selectedData?.is_cheque_handed &&
    ["General Manager-Payment"].includes(role)
  ) {
    handleSubmit = approvePayment;
  } else if (
    !selectedData?.trans_id &&
    [
      "Assistant Manager-Payment",
      "Associates-Payment",
      "Assistant Manager-Development",
      "Associates-Payment",
    ].includes(role)
  ) {
    handleSubmit = handleSubmitPayment;
  } else if (
    selectedData?.trans_id &&
    selectedData?.is_cheque_handed &&
    ["Senior Manager-Payment", "Senior Manager-Banking"].includes(role)
  ) {
    handleSubmit = handleCompletePayment;
  }
  let actionLabel;
  const isNotDev = pathname !== "/development/application";
  if (
    selectedData?.trans_id &&
    !selectedData?.is_cheque_handed &&
    needsFinalApproval &&
    isNotDev &&
    ["Cashier-Collection", "Branch Manager-Collection"].includes(role)
  ) {
    actionLabel = "Update";
  } else if (
    selectedData?.trans_id &&
    selectedData?.is_cheque_handed &&
    needsFinalApproval &&
    isNotDev &&
    ["Assistant Manager-Payment", "Associates-Payment"].includes(role) &&
    !selectedData?.payment_first_approval
  ) {
    actionLabel = isRemoval ? "Update" : "First Approval";
  } else if (
    selectedData?.trans_id &&
    selectedData?.is_cheque_handed &&
    role === "General Manager-Payment" &&
    isNotDev &&
    needsFinalApproval
  ) {
    actionLabel = isRemoval ? "Settlement Approval" : "Final Approval";
  } else if (
    !selectedData?.trans_id &&
    ["Assistant Manager-Payment", "Associates-Payment"].includes(role) &&
    isNotDev
  ) {
    actionLabel = "Save";
  } else if (
    selectedData?.trans_id &&
    selectedData?.is_cheque_handed &&
    role === "Senior Manager-Payment" &&
    selectedData?.settlement_status === "Settlement Approved" &&
    isRemoval
  ) {
    actionLabel = "Settlement Complete";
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
    getLotList,
  };
}
