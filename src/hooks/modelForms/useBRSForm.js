import { useState } from "react";
import { useDispatch } from "react-redux";
import {
  fetchDynamicResource,
  updateDynamicResource,
} from "../../redux/resourceSlice";

export function useBRSForm({ onClose, selectedData, role }) {
  const initialChequeDetails = {
    chequeStatus: selectedData?.payment_type?.cheque_status || "",
    brsCharge: "",
    bouncedReason: "",
    otherReason: "",
    chequeReturnDate: "",
    ...(selectedData?.payment_type?.cheque_status === "Bounced" && {
      collected_date: "",
    }),
  };
  const [chequeValues, setChequeValues] = useState(initialChequeDetails);
  const dispatch = useDispatch();

  const handleChangeCheque = (e) => {
    const { name, value } = e.target;
    setChequeValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUpdateCheques = async () => {
    const payload = {
      cheque_status: chequeValues?.chequeStatus,
      brs_charge: Number(chequeValues?.brsCharge) || 0,
      bounced_reason: chequeValues?.bouncedReason,
      ...(chequeValues?.bouncedReason === "Others" && {
        other_reason: chequeValues?.otherReason,
      }),
      cheque_return_date: chequeValues?.chequeReturnDate,
    };
    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType: "updateBrsCharge",
          params: {
            applicant_id: selectedData?.applicant_id,
            receipt_no: selectedData?.receipt_no,
          },
          data: payload,
        })
      );
      if (response?.payload.data.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllChequePayments",
          })
        );
        onClose();
      }
    } catch (e) {
      console.log(e, "Something went Wrong");
    }
  };
  const handleClearCheque = async () => {
    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType: "collectBrsCharge",
          params: {
            applicant_id: selectedData?.applicant_id,
            receipt_no: selectedData?.receipt_no,
          },
          data: {
            collected_date: chequeValues?.collected_date,
          },
        })
      );
      if (response?.payload.data.status === 200) {
        await fetchDynamicResource({
          resourceType: "getAllChequePayments",
        });
        onClose();
      }
    } catch (e) {
      console.log(e, "Error on update the brs collecting");
    }
  };
  const handleCancel = () => {
    onClose();
    setChequeValues(initialChequeDetails);
  };
  let handleSubmit;
  if (role === "Branch Manager-Collection") {
    handleSubmit = handleUpdateCheques;
  } else if (role === "Cashier-Collection") {
    handleSubmit = handleClearCheque;
  }
  let actionLabel;
  if (
    (selectedData?.payment_type?.cheque_status || "").toLowerCase() ===
      "realized" &&
    role === "Branch Manager-Collection"
  ) {
    actionLabel = "Update";
  } else if (
    role === "Cashier-Collection" &&
    selectedData?.payment_type?.cheque_status !== "realized"
  ) {
    actionLabel = "Collect";
  } else {
    actionLabel = null;
  }
  return {
    chequeValues,
    actionLabel,
    handleChangeCheque,
    handleSubmit,
    handleCancel,
  };
}
