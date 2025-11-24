import { useState } from "react";
import { useDispatch } from "react-redux";
import {
  fetchDynamicResource,
  updateDynamicResource,
} from "../../redux/resourceSlice";
import Helpers from "../../utills/Helpers";

export function useBRSForm({ onClose, selectedData, role, onPrint }) {
  const initialChequeDetails = {
    chequeStatus: selectedData?.payment_type?.cheque_status || "",
    brsCharge: "",
    bouncedReason: "",
    otherReason: "",
    chequeReturnDate: "",
    ...(selectedData?.payment_type?.cheque_status === "Bounced" && {
      collected_date: "",
    }),
    mode_of_payment: "",
    deposit_bank: "",
    source_bank: "",
    "cheque-trans_no": "",
    "cheque-trans_date": "",
  };
  const [chequeValues, setChequeValues] = useState(initialChequeDetails);
  const [errorValidation, setErrorValidation] = useState({});
  const dispatch = useDispatch();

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

  const handleUpdateCheques = async () => {
    const payload = {
      cheque_status: chequeValues?.chequeStatus,
      brs_charge: Number(chequeValues?.brsCharge) || 0,
      bounced_reason: chequeValues?.bouncedReason,
      ...(chequeValues?.bouncedReason === "Others" && {
        other_reason: chequeValues?.otherReason,
      }),
      cheque_return_date: chequeValues?.chequeReturnDate,
      mode_of_payment: chequeValues?.mode_of_payment,
      ...(chequeValues?.mode_of_payment !== "Cash" && {
        payment_type: {
          deposit_bank: chequeValues?.payment_type?.deposit_bank,
          source_bank: chequeValues?.payment_type?.source_bank,
          "cheque-trans_no": chequeValues?.payment_type["cheque-trans_no"],
          "cheque-trans_date": chequeValues?.payment_type["cheque-trans_date"],
        },
      }),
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
    const { isValid, errorValidation } = Helpers.validateAllFields({
      collected_date: chequeValues?.collected_date,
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
          deposit_bank: chequeValues?.deposit_bank,
          "cheque-trans_no": chequeValues["cheque-trans_no"],
          "cheque-trans_date": chequeValues["cheque-trans_date"],
          ...(chequeValues?.mode_of_payment === "Cheque" && {
            source_bank: chequeValues?.source_bank,
          }),
        },
      }),
    };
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
    setChequeValues(initialChequeDetails);
    setErrorValidation({});
    onClose();
  };
  let handleSubmit;
  if (
    (selectedData?.payment_type?.cheque_status || "").toLowerCase() ===
      "realized" &&
    role === "Branch Manager-Collection"
  ) {
    handleSubmit = handleUpdateCheques;
  } else if (
    role === "Cashier-Collection" &&
    (selectedData?.payment_type?.cheque_status || "").toLowerCase() ===
      "bounced"
  ) {
    handleSubmit = handleClearCheque;
  } else if (
    (selectedData?.payment_type?.cheque_status || "").toLowerCase() !==
    "realized"
  ) {
    handleSubmit = () =>
      onPrint(selectedData, {
        type: "brs charge",
      });
  } else {
    handleSubmit = null;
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
    (selectedData?.payment_type?.cheque_status || "").toLowerCase() ===
      "bounced"
  ) {
    actionLabel = "Collect";
  } else if (
    (selectedData?.payment_type?.cheque_status || "").toLowerCase() !==
    "realized"
  ) {
    actionLabel = "Print";
  } else {
    actionLabel = null;
  }

  return {
    chequeValues,
    actionLabel,
    handleChangeCheque,
    handleSubmit,
    handleCancel,
    errorValidation,
  };
}
