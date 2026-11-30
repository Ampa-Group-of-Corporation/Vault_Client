import { useEffect, useState } from "react";
import {
  createDynamicResource,
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";
import Cookies from "universal-cookie";
import Helpers from "../../utills/Helpers";

export function useCancelReceiptForm({
  onClose,
  role,
  selectedData,
  onUpdated,
}) {
  const dispatch = useDispatch();
  const Cookie = new Cookies();

  const emp_id = Cookie.get("emp_id") || "";
  const emp_name = Cookie.get("emp_name") || "";
  const [cancelReason, setCancelReason] = useState("");
  const [errorValidation, setErrorValidation] = useState({});

  const receiptType = selectedData?.is_brs
    ? "BRS"
    : selectedData?.amount_type === "monthly_subscription" ||
        ["Application Fees", "Transfer Fees"].includes(
          selectedData?.charge_type,
        )
      ? "INSTALLMENT"
      : ["Incidental Charges", "Property Advocate Charges"].includes(
            selectedData?.charge_type,
          )
        ? "PAYMENT"
        : "";

  const { min, max } = selectedData?.installment_range || {};
  const insNo = min === max ? String(min) : `${min} - ${max}`;

  const installmentNum =
    receiptType === "INSTALLMENT" ? insNo : selectedData?.ins_no;
  const cancel_type = selectedData?.is_brs
    ? "brs_charge"
    : selectedData?.amount_type === "charges"
      ? Helpers.transform(selectedData?.charge_type)
      : "monthly_subscription";

  const handleChange = (e) => {
    const { value } = e.target;

    setCancelReason(value);

    setErrorValidation((prevErrors) => {
      const updatedErrors = { ...prevErrors };

      if (
        value !== undefined &&
        value !== null &&
        String(value).trim() !== ""
      ) {
        delete updatedErrors.cancel_resone;
      }

      return updatedErrors;
    });
  };

  const handleSubmit = async () => {
    const receiptNo = Array.isArray(selectedData?.receipt_no)
      ? selectedData?.receipt_no.at(-1) || ""
      : selectedData?.receipt_no || "";

    const payload = {
      chit_id: selectedData?.chit_id || "",
      lot_no: selectedData?.lot_no || "",
      ins_no: installmentNum ?? null,
      receipt_no: receiptNo || "",
      cancel_type: cancel_type || "",
      cancel_reason: cancelReason || "",
      cancel_by: emp_name,
      cancel_by_id: emp_id,
      receipt_type: receiptType || "",
    };
    console.log("payload..", payload);
    // try {
    //   const response = await dispatch(
    //     createDynamicResource({
    //       resourceType: "cancelReceipt",
    //       data: payload,
    //     }),
    //   );
    //   console.log("cancelReceipt response:", response);
    //   const status =
    //     response?.payload?.data?.status ?? response?.payload?.status;

    //   if (status === 200 || status === 201) {
    //     await dispatch(
    //       fetchDynamicResource({
    //         resourceType: "getAllPaidInstallments",
    //       }),
    //     );
    //     // onUpdated?.();
    //     handleClearForm();

    //     return;
    //   }

    //   console.error("Cancel receipt failed:", response?.payload);
    // } catch (error) {
    //   console.error("Cancel receipt error:", error);
    // }
  };

  const handleClearForm = () => {
    setCancelReason("");
    setErrorValidation({});
    onClose();
  };

  return {
    cancelReason,
    handleChange,
    handleSubmit,
    handleClearForm,
    errorValidation,
  };
}
