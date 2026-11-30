import { useDispatch } from "react-redux";
import {
  createDynamicResource,
  fetchDynamicResource,
} from "../../redux/resourceSlice";
import { useState } from "react";
import Helpers from "../../utills/Helpers";
import { useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import moment from "moment";

export function useChargeColForm({
  onClose,
  selectedData,
  role,
  employee,
  employee_id,
  onPrint,
  rocNum,
}) {
  const chargeAmt = JSON.parse(selectedData?.charge_values || "{}");
  const initialChargeColDetails = {
    charge_paid_date: "",
    amount_type: "",
    // charge_type: "",
    mode_of_payment: "",
    // receipt_no: "",
    chit_id: "",
    lot_no: "",
    full_name: "",
    payment_type: {
      deposit_bank: "",
      source_bank: "",
      "cheque-trans_no": "",
      "cheque-trans_date": "",
    },
    cashier_comment: "",
    cashier_executive: employee,
    charge_amount: "",
  };
  const [collectionValues, setCollectionValues] = useState(
    initialChargeColDetails,
  );
  const [errorValidation, setErrorValidation] = useState({});
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const isDues = pathname === "/collection/dues";

  const handleChargeColChange = (e) => {
    const { name, value } = e.target;

    setErrorValidation((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      if (value && value.toString().trim() !== "") {
        delete updatedErrors[name];
      }
      return updatedErrors;
    });

    if (name.startsWith("payment_type.")) {
      const fieldName = name.split(".")[1];

      setCollectionValues((prev) => ({
        ...prev,
        payment_type: {
          ...prev.payment_type,
          [fieldName]: value,
        },
      }));
      return;
    }
    setCollectionValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const isIndividual = ["Notice Charge", "Suit Charge"].includes(
    selectedData?.charge_type,
  );
  const advocateFees =
    chargeAmt?.arbitration_fee +
    chargeAmt?.advocate_fee +
    chargeAmt?.paper_publication_fee?.total_amt;

  const incidental = selectedData?.incidental_charge_value;
  const advocate = selectedData?.property_advocate_charge_value;

  const source = incidental?.basic_amt != null ? incidental : advocate;

  const normalTotal =
    Number(source?.basic_amt ?? 0) + Number(source?.gst_amt ?? 0);

  const suitTotal =
    Number(chargeAmt?.arbitration_fee ?? 0) +
    Number(chargeAmt?.advocate_fee ?? 0) +
    Number(chargeAmt?.paper_publication_fee?.total_amt ?? 0);

  const isCollectTeam = ["Cashier-Collection"].includes(role);

  const paymentCollection = [
    "Assistant Manager-Payment",
    "General Manager-Payment",
    "Senior Manager-Payment",
  ].includes(role);

  const Individual = [
    "Assistant Manager-Individual",
    "Associates-Individual",
    "General Manager-Individual",
    "Senior Manager-Individual",
  ].includes(role);

  const IndividualTeam = [
    "Assistant Manager-Individual",
    "General Manager-Individual",
    "Senior Manager-Individual",
  ].includes(role);

  const handleChargeCollection = async () => {
    if (!paymentCollection && role !== "Cashier-Collection") {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to add charges",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return;
    }
    const payload = {
      chit_id: selectedData?.chit_id,
      lot_no: selectedData?.lot_no,
      amount_type: selectedData?.amount_type?.toLowerCase?.() ?? "",
      // charge_type: selectedData?.charge_type,
      charge_type:
        selectedData?.incidental_charge_value?.charge_type ||
        selectedData?.property_advocate_charge_value?.charge_type ||
        selectedData?.charge_type ||
        "",
      full_name: selectedData?.full_name,
      // receipt_no: collectionValues?.receipt_no ,
      charge_amount:
        selectedData?.charge_type === "Suit Charge"
          ? suitTotal || 0
          : normalTotal || 0,
      mode_of_payment: collectionValues?.mode_of_payment,
      charge_paid_date: moment(collectionValues?.charge_paid_date).format(
        "YYYY-MM-DD",
      ),
      ...(["NEFT", "Client Transfer", "Cheque"].includes(
        collectionValues?.mode_of_payment,
      ) && {
        payment_type: {
          deposit_bank: collectionValues.payment_type.deposit_bank,
          "cheque-trans_no": collectionValues.payment_type["cheque-trans_no"],
          "cheque-trans_date":
            // collectionValues.payment_type["cheque-trans_date"],c
            moment(collectionValues.payment_type["cheque-trans_date"]).format(
              "YYYY-MM-DD",
            ),
          ...(collectionValues.mode_of_payment === "Cheque" && {
            source_bank: collectionValues.payment_type.source_bank,
          }),
          cheque_status: "realized",
        },
      }),
      cashier_executive: employee,
      cashier_executive_id: employee_id,
      cashier_comment: collectionValues.cashier_comment,
    };

    const commonFields = {
      charge_paid_date: collectionValues.charge_paid_date,
      mode_of_payment: collectionValues.mode_of_payment,
      cashier_comment: collectionValues.cashier_comment,
      // receipt_no: collectionValues.receipt_no,
    };
    const chargeFields = ["NEFT", "Client Transfer", "Cheque"].includes(
      collectionValues?.mode_of_payment,
    )
      ? {
          "payment_type.deposit_bank":
            collectionValues.payment_type.deposit_bank,
          "payment_type.cheque-trans_no":
            collectionValues.payment_type["cheque-trans_no"],
          "payment_type.cheque-trans_date":
            collectionValues.payment_type["cheque-trans_date"],
          ...(collectionValues.mode_of_payment === "Cheque" && {
            "payment_type.source_bank":
              collectionValues.payment_type.source_bank,
          }),
          "payment_type.cheque_status": "realized",
        }
      : {};

    const fieldsToValidate = { ...commonFields, ...chargeFields };

    const { isValid, errorValidation } =
      Helpers.validateAllFields(fieldsToValidate);
    if (!isValid) {
      setErrorValidation(errorValidation);
      return;
    }
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: isIndividual
            ? "markIndividualChargeAsPaid"
            : "markPaymentChargeAsPaid",
          params: {
            applicant_id: selectedData?.applicant_id,
            ...(isIndividual && { id: selectedData?.id }),
          },
          data: payload,
        }),
      );
      if (response.payload.data.status === 200) {
        onClose();
        setCollectionValues(initialChargeColDetails);
        const resourceType = isIndividual
          ? "getAllIndividualCharges"
          : "getAllPaymentCharges";
        await dispatch(fetchDynamicResource({ resourceType: resourceType }));
      }
    } catch (e) {
      console.log(e, "error from the collecting charges");
    }
  };
  const isIncidental =
    selectedData?.charge_type === "Incidental Charges"
      ? selectedData?.incidental_charge_value
      : selectedData?.property_advocate_charge_value;

  const onApproveChargeCol = async () => {
    if (!paymentCollection && !Individual) {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to add charges",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return;
    }
    const payload = isIndividual
      ? { indiv_charge_approval: true }
      : { payment_charge_approval: true, approved_emp_id: employee_id };
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: isIndividual
            ? "approveIndivCharge"
            : "approvePaymentCharge",
          params: {
            applicant_id: selectedData?.applicant_id,
            receipt_no: isIncidental
              ? isIncidental?.receipt_no
              : selectedData?.receipt_no,
          },
          data: payload,
        }),
      );
      const status = response?.payload?.data?.status;
      if (status === 200) {
        onClose();
        const resourceType = isIndividual
          ? "getAllIndividualCharges"
          : "getAllPaymentCharges";
        await dispatch(fetchDynamicResource({ resourceType: resourceType }));
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleSendSMS = async () => {
    const chargeValues = JSON.parse(selectedData?.charge_values || "{}");
    const payload = {
      full_name: selectedData?.full_name ?? "",
      ins_no: null,
      applicant_id: selectedData?.applicant_id ?? "",
      paid_amount:
        selectedData?.charge_type === "Incidental Charges"
          ? selectedData?.incidental_charge_value?.total_amt
          : selectedData?.charge_type === "Property Advocate Charges"
            ? selectedData?.property_advocate_charge_value?.total_amt
            : selectedData?.charge_type === "Suit Charge"
              ? selectedData?.charge_amount
              : chargeValues?.total_amt,
      mode_of_payment:
        selectedData?.charge_type === "Incidental Charges"
          ? selectedData?.incidental_charge_value?.mode_of_payment
          : selectedData?.charge_type === "Property Advocate Charges"
            ? selectedData?.property_advocate_charge_value?.mode_of_payment
            : selectedData?.mode_of_payment,
      chit_id: selectedData?.chit_id ?? "",
      lot_no: selectedData?.lot_no ?? "",
      paid_date:
        selectedData?.charge_type === "Incidental Charges"
          ? moment(
              selectedData?.incidental_charge_value?.charge_paid_date,
            ).format("DD-MM-YYYY")
          : selectedData?.charge_type === "Property Advocate Charges"
            ? moment(
                selectedData?.property_advocate_charge_value?.charge_paid_date,
              ).format("DD-MM-YYYY")
            : moment(selectedData?.charge_paid_date).format("DD-MM-YYYY"),
      cashier_executive:
        selectedData?.charge_type === "Incidental Charges"
          ? selectedData?.incidental_charge_value?.cashier_executive
          : selectedData?.charge_type === "Property Advocate Charges"
            ? selectedData?.property_advocate_charge_value?.cashier_executive
            : selectedData?.cashier_executive,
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

  const handleClearChargeCol = () => {
    onClose();
    setCollectionValues(initialChargeColDetails);
    setErrorValidation({});
  };

  const transformReceipt = (e) => {
    if (Array.isArray(e)) {
      return e.length > 0 ? e[e.length - 1] : "";
    }
    return e || "";
  };

  const isEmpty = (val) =>
    !val ||
    (typeof val === "string" && val.trim() === "") ||
    (Array.isArray(val) && val.length === 0);

  const hasReceipt = !isEmpty(
    isIncidental
      ? isIncidental?.receipt_no
      : transformReceipt(selectedData?.receipt_no),
  );

  // ================= HANDLE SUBMIT =================
  let handleSubmit;

  if (
    !hasReceipt &&
    (paymentCollection || Individual || role === "Cashier-Collection")
  ) {
    handleSubmit = handleChargeCollection;
  } else if (
    hasReceipt &&
    (isIndividual
      ? !selectedData?.indiv_charge_approval
      : !selectedData?.payment_charge_approval) &&
    (paymentCollection || Individual)
  ) {
    handleSubmit = onApproveChargeCol;
  } else if (hasReceipt) {
    handleSubmit = () =>
      onPrint(selectedData, {
        type: "payment charge",
        roc_no: rocNum.roc_no,
        branch: rocNum.branch,
      });
  } else {
    handleSubmit = null;
  }

  // ================= ACTION LABEL =================
  let actionLabel;

  if (
    !hasReceipt &&
    (paymentCollection || role === "Cashier-Collection") &&
    pathname === "/collection/dues"
  ) {
    actionLabel = "Collect";
  } else if (
    hasReceipt &&
    pathname === "/collection/paid" &&
    !selectedData?.indiv_charge_approval &&
    isIndividual &&
    Individual
  ) {
    actionLabel = "Approve";
  } else if (
    hasReceipt &&
    pathname === "/collection/paid" &&
    (selectedData?.incidental_charge_value?.payment_charge_approval === false ||
      selectedData?.property_advocate_charge_value?.payment_charge_approval ===
        false) &&
    !selectedData?.payment_charge_approval &&
    !isIndividual &&
    IndividualTeam
  ) {
    actionLabel = "Approve";
  }  else if (hasReceipt) {
    handleSubmit = () =>
      onPrint(selectedData, {
        type: "payment charge",
        roc_no: rocNum.roc_no,
        branch: rocNum.branch,
      });
    actionLabel = "Print";
  } else {
    actionLabel = null;
  }

  return {
    collectionValues,
    handleChargeColChange,
    handleClearChargeCol,
    handleSubmit,
    handleSendSMS,
    actionLabel,
    errorValidation,
    isDues,
  };
}
