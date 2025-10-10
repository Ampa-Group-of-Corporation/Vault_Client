import { useDispatch } from "react-redux";
import {
  createDynamicResource,
  fetchDynamicResource,
} from "../../redux/resourceSlice";
import { useState } from "react";
import Helpers from "../../utills/Helpers";

export function useChargeColForm({ onClose, selectedData, role }) {
  const chargeAmt = JSON.parse(selectedData?.charge_values || "{}");
  const initialChargeColDetails = {
    charge_paid_date: "",
    amount_type: "",
    charge_type: "",
    mode_of_payment: "",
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
    cashier_executive: role,
    charge_amount: "",
  };
  const [collectionValues, setCollectionValues] = useState(
    initialChargeColDetails
  );
  const [errorValidation, setErrorValidation] = useState({});
  const dispatch = useDispatch();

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

  //   const handleChargeColChange = (e) => {
  //     const { name, value } = e.target;

  //     if (name.startsWith("payment_type.")) {
  //       const [, fieldName] = name.split("."); // cleaner destructuring

  //       setCollectionValues((prev) => ({
  //         ...prev,
  //         payment_type: {
  //           ...prev.payment_type,
  //           [fieldName]: value,
  //         },
  //       }));
  //     } else {
  //       setCollectionValues((prev) => ({
  //         ...prev,
  //         [name]: value,
  //       }));
  //     }
  //   };

  const isIndividual = ["Notice Charge", "Suit Charge"].includes(
    selectedData?.charge_type
  );
  const advocateFees =
    chargeAmt?.arbitration_fee +
    chargeAmt?.advocate_fee +
    chargeAmt?.paper_publication_fee?.total_amt;

  const handleChargeCollection = async () => {
    const payload = {
      chit_id: selectedData?.chit_id,
      lot_no: selectedData?.lot_no,
      amount_type: selectedData?.amount_type,
      charge_type: selectedData?.charge_type,
      full_name: selectedData?.full_name,
      charge_amount:
        selectedData?.charge_type === "Notice Charge" ||
        selectedData?.charge_type === "Incidental Charges"
          ? chargeAmt.total_amt
          : advocateFees,
      mode_of_payment: collectionValues?.mode_of_payment,
      charge_paid_date: collectionValues?.charge_paid_date,
      ...(["NEFT", "IMPS", "Cheque"].includes(
        collectionValues?.mode_of_payment
      ) && {
        payment_type: {
          deposit_bank: collectionValues.payment_type.deposit_bank,
          "cheque-trans_no": collectionValues.payment_type["cheque-trans_no"],
          "cheque-trans_date":
            collectionValues.payment_type["cheque-trans_date"],
          ...(collectionValues.mode_of_payment === "Cheque" && {
            source_bank: collectionValues.payment_type.source_bank,
          }),
          cheque_status: "realized",
        },
      }),
      cashier_executive: role,
      cashier_comment: collectionValues.cashier_comment,
    };

    const commonFields = {
      charge_paid_date: collectionValues.charge_paid_date,
      mode_of_payment: collectionValues.mode_of_payment,
      cashier_comment: collectionValues.cashier_comment,
    };
    const chargeFields = ["NEFT", "IMPS", "Cheque"].includes(
      collectionValues?.mode_of_payment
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
          },
          data: payload,
        })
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

  const onApproveChargeCol = async () => {
    const payload = isIndividual
      ? { indiv_charge_approval: true }
      : { payment_charge_approval: true };
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: isIndividual
            ? "approveIndivCharge"
            : "approvePaymentCharge",
          params: {
            applicant_id: selectedData?.applicant_id,
            receipt_no: selectedData?.receipt_no,
          },
          data: payload,
        })
      );
      if (response.payload.data.status === 200) {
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
  const handleClearChargeCol = () => {
    onClose();
    setCollectionValues(initialChargeColDetails);
    setErrorValidation({});
  };

  let handleSubmit;
  if (!selectedData?.receipt_no) {
    handleSubmit = handleChargeCollection;
  } else if (selectedData?.receipt_no) {
    handleSubmit = onApproveChargeCol;
  }

  let actionLabel;
  if (!selectedData?.receipt_no && role === "Cashier-Collection") {
    actionLabel = "Collect";
  } else if (
    selectedData?.receipt_no &&
    !selectedData?.payment_charge_approval &&
    role === "Branch Manager-Collection"
  ) {
    actionLabel = "Approve";
  } else {
    actionLabel = null;
  }

  return {
    collectionValues,
    handleChargeColChange,
    handleClearChargeCol,
    handleSubmit,
    actionLabel,
    errorValidation,
  };
}
