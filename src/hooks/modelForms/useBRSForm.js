import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {
  createDynamicResource,
  fetchDynamicResource,
  getResourceCode,
  updateDynamicResource,
} from "../../redux/resourceSlice";
import Helpers from "../../utills/Helpers";
import { toast } from "react-toastify";
import { useLocation } from "react-router-dom";
import moment from "moment";

export function useBRSForm({
  onClose,
  selectedData,
  role,
  employee,
  employee_id,
  onPrint,
  onPreview,
  applications,
  rocNum,
}) {
  const getBrsType = (data) => {
    if (data?.incidental_charge_value || data?.property_advocate_charge_value) {
      return "PAYMENT";
    }
    if (data?.ins_no !== undefined && data?.ins_no !== null) {
      return "INSTALLMENT";
    }
    if (data?.individual_charge_value) {
      return "INDIVIDUAL";
    }
    return "BRS";
  };

  const initialChequeDetails = {
    chequeStatus:
      selectedData?.cheque_status ||
      selectedData?.payment_type?.cheque_status ||
      "",
    brsCharge: "",
    bouncedReason: "",
    otherReason: "",
    chequeReturnDate: "",
    ...(selectedData?.cheque_status === "Bounced" && {
      collected_date: "",
    }),
    mode_of_payment: "",
    charge_type: "",
    deposit_bank: "",
    source_bank: "",
    "cheque-trans_no": "",
    "cheque-trans_date": "",
    charge_type: "",
    brsType: getBrsType(selectedData),
  };
  const [chequeValues, setChequeValues] = useState(initialChequeDetails);
  const [errorValidation, setErrorValidation] = useState({});
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const isDues = pathname === "/collection/dues";

  const handleChangeCheque = (e) => {
    const { name, value } = e.target;

    setErrorValidation((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      if (value && value.toString().trim() !== "") {
        delete updatedErrors[name];
      }
      return updatedErrors;
    });

    setChequeValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const applicantId = applications?.find(
    (item) =>
      item.chit_id === selectedData?.chit_id &&
      item.lot_no === selectedData?.lot_no,
  )?.applicant_id;

  const chargeType =
    chequeValues?.brsType == "INSTALLMENT"
      ? selectedData?.charge_type
      : chequeValues?.brsType == "PAYMENT"
        ? selectedData?.charge_type
        : chequeValues?.brsType == "INDIVIDUAL"
          ? selectedData?.individual_charge_value
          : null;

  const receipts = selectedData?.receipt_no;
  const getLastReceipt = receipts?.at(-1);

  const isPaymentRecipt =
    ["Incidental Charges", "Property Advocate Charges"].includes(
      selectedData?.charge_type,
    ) || selectedData?.brs_id
      ? receipts
      : getLastReceipt;

  const handleUpdateCheques = async () => {
    if (chequeValues.chequeStatus.toLowerCase() === "realized") {
      toast.info(`Kindly change the Cheque Status to "Bounced"`);
      return;
    }
    const payload = {
      cheque_status: chequeValues.chequeStatus,
      brs_charge: Number(chequeValues?.brsCharge) || 0,
      bounced_reason: chequeValues?.bouncedReason,
      ...(chequeValues?.bouncedReason === "Others" && {
        other_reason: chequeValues?.otherReason,
      }),
      cheque_return_date: chequeValues?.chequeReturnDate,
      brsType: chequeValues?.brsType,
      charge_type: chargeType,
    };
    const commonFields = {
      brsCharge: chequeValues?.brsCharge,
      bouncedReason: chequeValues?.bouncedReason,
      chequeReturnDate: chequeValues?.chequeReturnDate,
    };

    const specificFields = {
      ...(chequeValues?.bouncedReason === "Others" && {
        otherReason: chequeValues?.otherReason,
      }),
    };

    const fieldsToValidate = { ...commonFields, ...specificFields };

    const { isValid, errorValidation } =
      Helpers.validateAllFields(fieldsToValidate);

    if (!isValid) {
      setErrorValidation(errorValidation);
      return;
    }
    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType: "updateBrsCharge",
          params: {
            applicant_id: applicantId,
            receipt_no: isPaymentRecipt,
          },
          data: payload,
        }),
      );
      if (response?.payload.data.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllChequePayments",
          }),
        );
        onClose();
      }
    } catch (e) {
      console.log(e, "Something went Wrong");
    }
  };

  const handleSendSMS = async () => {
    const payload = {
      full_name: selectedData?.full_name ?? "",
      ins_no: selectedData?.ins_no,
      applicant_id: selectedData?.applicant_id ?? "",
      paid_amount: selectedData?.brs_charge,
      mode_of_payment: selectedData?.payment_mode,
      chit_id: selectedData?.chit_id ?? "",
      lot_no: selectedData?.lot_no ?? "",
      paid_date: moment(selectedData?.collected_date).format("DD-MM-YYYY"),
      cashier_executive: selectedData?.cashier_executive,
    };
    try {
      await dispatch(
        createDynamicResource({
          resourceType: "collectionSMS",
          data: payload,
        }),
      );
    } catch (e) {
      console.log(e, "somthing went wrong");
    }
  };

  const handleClearCheque = async () => {
    const { isValid, errorValidation } = Helpers.validateAllFields({
      collected_date: chequeValues?.collected_date,
      mode_of_payment: chequeValues?.mode_of_payment,
      ...(chequeValues?.mode_of_payment !== "Cash" && {
        deposit_bank: chequeValues?.deposit_bank,
        "cheque-trans_no": chequeValues["cheque-trans_no"],
        "cheque-trans_date": chequeValues["cheque-trans_date"],
        ...(chequeValues?.mode_of_payment === "Cheque" && {
          source_bank: chequeValues?.source_bank,
        }),
      }),
    });
    if (!isValid) {
      setErrorValidation(errorValidation);
      return;
    }
    const payload = {
      collected_date: chequeValues?.collected_date,
      mode_of_payment: chequeValues?.mode_of_payment,
      ...(chequeValues?.mode_of_payment !== "Cash" && {
        payment_type: {
          payment_details: {
            deposit_bank: chequeValues?.deposit_bank,
            "cheque-trans_no": chequeValues["cheque-trans_no"],
            "cheque-trans_date": chequeValues["cheque-trans_date"],
            ...(chequeValues?.mode_of_payment === "Cheque" && {
              source_bank: chequeValues?.source_bank,
            }),
          },
        },
      }),
      cashier_executive: employee,
      cashier_executive_id: employee_id,
    };
    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType: "collectBrsCharge",
          params: {
            applicant_id: applicantId,
            receipt_no: selectedData?.receipt_no,
          },
          data: payload,
        }),
      );
      if (response?.payload.data.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllChequePayments",
          }),
        );
        onClose();
      }
    } catch (e) {
      console.log(e, "Error on update the brs collecting");
    }
  };
  const approveCheque = async () => {
    if (!applicantId && !selectedData?.linked_receipt_no) {
      Helpers.notifyError("Missing applicant ID or linked receipt number");
      return;
    }
    const payload = {
      brs_charge_approval: true,
    };
    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType: "approveBrsCharge",
          params: {
            linked_receipt_no: selectedData?.linked_receipt_no,
            applicant_id: applicantId,
          },
          data: payload,
        }),
      );
      if (response?.payload.data.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllChequePayments",
          }),
        );
        onClose();
      }
    } catch (e) {
      console.log(e, "Error on update the brs collecting");
    }
  };

  const handleCancel = () => {
    setChequeValues(initialChequeDetails);
    setErrorValidation({});
    onClose();
  };
  const chequeStatus = (
    selectedData?.cheque_status ||
    selectedData?.payment_type?.cheque_status ||
    ""
  ).toLowerCase();

  const isIndividual = role === "Senior Manager-Individual";
  const isBM = role === "Branch Manager-Collection";
  const isCashier = role === "Cashier-Collection";
  const canAct = isBM || isCashier;

  let handleSubmit = null;

  if (chequeStatus === "realized" && canAct) {
    handleSubmit = handleUpdateCheques;
  } else if (isIndividual && selectedData?.is_brs_collected) {
    handleSubmit = approveCheque;
  } else if (chequeStatus === "bounced" && canAct) {
    handleSubmit = handleClearCheque;
  } else if (chequeStatus !== "realized") {
    handleSubmit = () =>
      onPrint(selectedData, {
        type: "brs charge",
        roc_no: rocNum.roc_no,
        branch: rocNum.branch,
      });
  } else if (chequeStatus !== "realized") {
    handleSubmit = () =>
      onPreview(selectedData, {
        type: "brs charge",
        roc_no: rocNum.roc_no,
        branch: rocNum.branch,
      });
  }

  let actionLabel = null;

  // if (chequeStatus === "realized" && canAct) {
  //   actionLabel = "Update";
  // } else if (
  //   chequeStatus === "bounced" &&
  //   !selectedData?.is_brs_collected &&
  //   canAct
  // ) {
  //   actionLabel = "Collect";
  // } else if (chequeStatus === "cleared") {
  //   actionLabel = "Print";
  // } else if (chequeStatus === "cleared") {
  //   actionLabel = "Preview";
  // } else if (
  //   isIndividual &&
  //   selectedData?.is_brs_collected &&
  //   !selectedData?.brs_charge_approval
  // ) {
  //   actionLabel = "Approve";
  // }

  if (
    isIndividual &&
    selectedData?.is_brs_collected &&
    selectedData?.brs_charge_approval === false
  ) {
    handleSubmit = approveCheque;
    actionLabel = "Approve";
  } else if (chequeStatus === "realized" && canAct) {
    handleSubmit = handleUpdateCheques;
    actionLabel = "Update";
  } else if (
    chequeStatus === "bounced" &&
    !selectedData?.is_brs_collected &&
    canAct
  ) {
    handleSubmit = handleClearCheque;
    actionLabel = "Collect";
  } else if (chequeStatus === "cleared") {
    handleSubmit = () =>
      onPrint(selectedData, {
        type: "brs charge",
        roc_no: rocNum.roc_no,
        branch: rocNum.branch,
      });
    actionLabel = "Print";
  } else if (chequeStatus !== "realized") {
    handleSubmit = () =>
      onPrint(selectedData, {
        type: "brs charge",
        roc_no: rocNum.roc_no,
        branch: rocNum.branch,
      });
  }

  return {
    chequeValues,
    actionLabel,
    handleChangeCheque,
    handleSubmit,
    handleCancel,
    handleSendSMS,
    errorValidation,
    isDues,
  };
}
