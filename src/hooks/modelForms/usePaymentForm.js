import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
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
    paying_amount:
      selectedData?.paying_amount || selectedData?.final_amount_to_pay || "",
    cheque_issued_date: selectedData?.cheque_issued_date || "",
    is_cheque_handed:
      selectedData?.is_cheque_handed === true ? "yes" : "no" || "no",
    settlement_status: selectedData?.settlement_status || "",
    withdrawan_date: selectedData?.withdrawan_date || "",
    cheque_issued_by: employee || "",
  };

  const buildInitialChequeEntries = () => {
    if (selectedData?.trans_details?.length) {
      return selectedData?.trans_details?.map((d) => ({
        cheque_bank_name: d?.cheque_bank_name || "",
        cheque_no: d?.cheque_no || "",
        cheque_date: d?.cheque_date || "",
        cheque_amount: d?.cheque_amount || "",
      }));
    }
    return [
      {
        cheque_bank_name: selectedData?.cheque_bank_name || "",
        cheque_no: selectedData?.cheque_no || "",
        cheque_date: selectedData?.cheque_date || "",
        cheque_amount: selectedData?.cheque_amount || "",
      },
    ];
  };

  const [paymentValue, setPaymentValue] = useState(initialPaymentDetails);
  const [chequeEntries, setChequeEntries] = useState(buildInitialChequeEntries);
  const [noOfCheques, setNoOfCheques] = useState(
    selectedData?.trans_details?.length || 1,
  );
  const [errorValidation, setErrorValidation] = useState({});
  const [getLotList, setGetLotList] = useState([]);

  const dispatch = useDispatch();
  const { pathname } = useLocation();

  useEffect(() => {
    if (!["Cheque", "NEFT"].includes(paymentValue.mode_of_pay)) {
      setChequeEntries([
        {
          cheque_bank_name: "",
          cheque_no: "",
          cheque_date: "",
          cheque_amount: "",
        },
      ]);
      setNoOfCheques(1);
    }
  }, [paymentValue.mode_of_pay]);

  const handleNoOfChequesChange = (e) => {
    const count = e.target.value;
    if (count > 8) {
      toast.info("The maximum number of cheques allowed is 8.");
      return;
    }
    setNoOfCheques(count);
    setChequeEntries((prev) => {
      if (count > prev.length) {
        const toAdd = Array.from({ length: count - prev.length }, () => ({
          cheque_bank_name: "",
          cheque_no: "",
          cheque_date: "",
          cheque_amount: "",
        }));
        return [...prev, ...toAdd];
      } else {
        return prev.slice(0, count);
      }
    });
  };

  // const handleChequeEntryChange = (index, field, value) => {
  //   const maxAmount = selectedData?.prize_money_adjustment
  //     ? (Number(selectedData?.prize_amount) ?? 0) -
  //       ((selectedData?.company_commission * 18) / 100 ?? 0) -
  //       selectedData?.prize_money_adjustment
  //     : (Number(selectedData?.prize_amount) ?? 0) -
  //         ((selectedData?.company_commission ?? 0) * 18) / 100 ||
  //       selectedData?.final_amount_to_pay ||
  //       selectedData?.paying_amount ||
  //       0;

  //   if (field === "cheque_amount") {
  //     const updatedEntries = chequeEntries.map((entry, i) =>
  //       i === index ? { ...entry, [field]: Number(value) || 0 } : entry,
  //     );

  //     const totalChequeAmount = updatedEntries.reduce(
  //       (sum, item) => sum + Number(item?.cheque_amount || 0),
  //       0,
  //     );

  //     if (totalChequeAmount > maxAmount) {
  //       toast.error(`Total cheque amount cannot exceed ₹${maxAmount}`);
  //       return;
  //     }
  //   }

  //   setChequeEntries((prev) =>
  //     prev.map((entry, i) =>
  //       i === index ? { ...entry, [field]: value } : entry,
  //     ),
  //   );

  //   setErrorValidation((prev) => {
  //     const updated = { ...prev };
  //     delete updated[`${field}_${index}`];
  //     delete updated[field];
  //     return updated;
  //   });
  // };

  const handleChequeEntryChange = (index, field, value) => {
    const maxAmount = selectedData?.payment_details
      ? Number(selectedData?.payment_details?.balance_amount) || 0
      : selectedData?.prize_money_adjustment
        ? (Number(selectedData?.prize_amount) || 0) -
          ((Number(selectedData?.company_commission) || 0) * 18) / 100 -
          (Number(selectedData?.prize_money_adjustment) || 0)
        : (Number(selectedData?.prize_amount) || 0) -
            ((Number(selectedData?.company_commission) || 0) * 18) / 100 ||
          Number(selectedData?.final_amount_to_pay) ||
          Number(selectedData?.paying_amount) ||
          0;

    if (field === "cheque_amount") {
      const updatedEntries = chequeEntries.map((entry, i) =>
        i === index ? { ...entry, [field]: Number(value) || 0 } : entry,
      );

      const totalChequeAmount = updatedEntries.reduce(
        (sum, item) => sum + Number(item?.cheque_amount || 0),
        0,
      );

      if (totalChequeAmount > maxAmount) {
        toast.error(
          `Total cheque amount cannot exceed ₹${Helpers.priceFormate(maxAmount)}`,
        );
        return;
      }
    }

    setChequeEntries((prev) =>
      prev.map((entry, i) =>
        i === index ? { ...entry, [field]: value } : entry,
      ),
    );

    setErrorValidation((prev) => {
      const updated = { ...prev };
      delete updated[`${field}_${index}`];
      delete updated[field];
      return updated;
    });
  };

  const buildChequePayload = () => {
    return {
      trans_details: chequeEntries.map((e) => ({
        cheque_bank_name: e?.cheque_bank_name,
        cheque_no: e?.cheque_no || null,
        cheque_date: e?.cheque_date,
        cheque_amount: Number(e?.cheque_amount) || 0,
        withdrawan_date: null,
      })),
    };
  };

  const validateChequeEntries = () => {
    const errors = {};
    chequeEntries?.forEach((entry, i) => {
      if (!entry?.cheque_bank_name)
        errors[`cheque_bank_name_${i}`] = "Bank name is required";
      if (!entry?.cheque_no)
        errors[`cheque_no_${i}`] = "Cheque/Trans No is required";
      if (!entry?.cheque_date)
        errors[`cheque_date_${i}`] = "Cheque/Trans Date is required";
      if (!entry?.cheque_amount)
        errors[`cheque_amount_${i}`] = "Cheque Amount is required";
    });
    return errors;
  };

  const handlePaymentChanges = (e) => {
    const { name, value } = e.target;
    setPaymentValue((prev) => ({ ...prev, [name]: value }));
    setErrorValidation((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      if (value && value.toString().trim() !== "") {
        delete updatedErrors[name];
      }
      return updatedErrors;
    });
  };

  const isRemoval = pathname === "/suit/removal/payment";

  const handleSubmitPayment = async () => {
    const isChequeMode = ["Cheque", "NEFT"].includes(paymentValue?.mode_of_pay);

    if (isChequeMode) {
      const chequeErrors = validateChequeEntries();
      if (Object.keys(chequeErrors).length > 0) {
        setErrorValidation((prev) => ({ ...prev, ...chequeErrors }));
        return;
      }
    }

    const basePayload = {
      trans_date: paymentValue?.trans_date,
      mode_of_pay: paymentValue?.mode_of_pay,
      paying_amount: selectedData?.payment_details
        ? Number(selectedData?.payment_details?.balance_amount) || 0
        : selectedData?.prize_money_adjustment
          ? (Number(selectedData?.prize_amount) ?? 0) -
            ((selectedData?.company_commission * 18) / 100 ?? 0) -
            selectedData?.prize_money_adjustment
          : (Number(selectedData?.prize_amount) ?? 0) -
              ((selectedData?.company_commission ?? 0) * 18) / 100 ||
            selectedData?.final_amount_to_pay,
    };

    const payload = {
      ...basePayload,
      ...(isChequeMode && buildChequePayload()),
    };

    const totalChequeAmount = chequeEntries.reduce(
      (sum, item) => sum + (Number(item?.cheque_amount) || 0),
      0,
    );

    if (totalChequeAmount !== basePayload.paying_amount) {
      toast.error(
        `Total cheque amount must match the settlement amount of ₹${Helpers.priceFormate(basePayload.paying_amount)}.`,
      );
      return;
    }

    const { isValid, errorValidation: fieldErrors } = Helpers.validateAllFields(
      {
        trans_date: payload.trans_date,
        mode_of_pay: payload.mode_of_pay,
        paying_amount: payload.paying_amount,
      },
    );

    if (!isValid) {
      setErrorValidation(fieldErrors);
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
        await dispatch(fetchDynamicResource({ resourceType: getApiName }));
        onClose();
        setPaymentValue(initialPaymentDetails);
        setChequeEntries([
          {
            cheque_bank_name: "",
            cheque_no: "",
            cheque_date: "",
            cheque_amount: "",
          },
        ]);
        setNoOfCheques(1);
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
    const isChequeMode = ["Cheque", "NEFT"].includes(paymentValue?.mode_of_pay);

    if (isChequeMode) {
      const chequeErrors = validateChequeEntries();
      if (Object.keys(chequeErrors).length > 0) {
        setErrorValidation((prev) => ({ ...prev, ...chequeErrors }));
        return;
      }
    }

    const chequePayload = buildChequePayload();

    const payload = {
      ...restData,
      cheque_issued_date: paymentValue?.cheque_issued_date,
      is_cheque_handed: paymentValue?.is_cheque_handed === "yes",
      ...(selectedData?.cheque_issued_by == null && {
        cheque_issued_by: paymentValue?.cheque_issued_by,
      }),
      ...(isChequeMode && chequePayload),
    };

    if (paymentValue?.is_cheque_handed === "no") {
      Helpers.notifyInfo("Please set Cheque Handover to Yes.");
      return;
    }
    const { isValid, errorValidation: fieldErrors } = Helpers.validateAllFields(
      {
        ...payload,
        trans_details: payload?.trans_details?.map(
          ({ withdrawan_date, ...rest }) => rest,
        ),
      },
    );

    if (!isValid) {
      setErrorValidation(fieldErrors);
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
        await dispatch(fetchDynamicResource({ resourceType: getApiName }));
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

  const paymentTeam = [
    "Assistant Manager-Payment",
    "Associates-Payment",
    "General Manager-Payment",
  ].includes(role);

  const approvePayment = async () => {
    if (paymentTeam && !selectedData?.is_cheque_handed) {
      Helpers.notifyInfo("Cheque handover is not completed by Collection Team");
      return;
    }
    try {
      let approveAPI;
      let approvePayload;
      if (isRemoval && paymentTeam) {
        approveAPI = "approveSettlement";
        approvePayload = { settlement_approval: true };
      } else if (paymentTeam) {
        approveAPI = "finalApprovePayment";
        approvePayload = { payment_final_approval: true };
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
        await dispatch(
          fetchDynamicResource({
            resourceType: isRemoval
              ? "getAllRemovedApplication"
              : "getAllPaymentCharges",
          }),
        );
        onClose();
        setShowForm(false);
      }
    } catch (e) {
      console.error("Approval failed:", e);
    }
  };

  const handleCompletePayment = async () => {
    if (paymentValue?.settlement_status !== "Settlement Completed") {
      Helpers.notifyError(
        "Cannot update payment. Please set Settlement Status → Settlement Completed.",
      );
      return;
    }
    const transactionDetails = chequeEntries?.map((e) => ({
      cheque_bank_name: e?.cheque_bank_name,
      cheque_no: e?.cheque_no || null,
      cheque_date: e?.cheque_date,
      cheque_amount: Number(e?.cheque_amount) || 0,
      withdrawan_date: paymentValue?.withdrawan_date,
    }));

    const payload = {
      trans_details: transactionDetails,
      settlement_status: paymentValue?.settlement_status,
    };
    if (!paymentValue?.withdrawan_date) {
      setErrorValidation((prev) => ({
        ...prev,
        withdrawan_date: "Withdrawn date is required",
      }));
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
          fetchDynamicResource({ resourceType: "getAllRemovedApplication" }),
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
    setPaymentValue(initialPaymentDetails);
    setChequeEntries(buildInitialChequeEntries());
    setNoOfCheques(selectedData?.trans_details?.length || 1);
    setErrorValidation({});
    setGetLotList([]);
  };

  let handleSubmit;
  if (
    selectedData?.trans_id &&
    (role === "Cashier-Collection" || role === "Branch Manager-Collection")
  ) {
    handleSubmit = handleUpdatePayment;
  } else if (
    selectedData?.trans_id &&
    selectedData?.is_cheque_handed &&
    paymentTeam
  ) {
    handleSubmit = async () => {
      await handleUpdatePayment();
      await approvePayment();
    };
  } else if (!selectedData?.trans_id && paymentTeam) {
    handleSubmit = handleSubmitPayment;
  } else if (
    selectedData?.trans_id &&
    selectedData?.is_cheque_handed &&
    ["General Manager-Banking", "Senior Manager-Banking"].includes(role)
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
    paymentTeam
  ) {
    actionLabel = "Approved";
  } else if (
    selectedData?.trans_id &&
    selectedData?.is_cheque_handed &&
    paymentTeam &&
    isNotDev &&
    needsFinalApproval
  ) {
    actionLabel = isRemoval && "Settlement Approval";
  } else if (!selectedData?.trans_id && paymentTeam && isNotDev) {
    actionLabel = "Save";
  } else if (
    selectedData?.trans_id &&
    selectedData?.is_cheque_handed &&
    ["General Manager-Banking", "Senior Manager-Banking"].includes(role) &&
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
    chequeEntries,
    noOfCheques,
    handleNoOfChequesChange,
    handleChequeEntryChange,
  };
}
