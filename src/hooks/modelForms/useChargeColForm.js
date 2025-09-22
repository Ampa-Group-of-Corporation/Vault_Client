import { useDispatch } from "react-redux";
import {
  createDynamicResource,
  fetchDynamicResource,
} from "../../redux/resourceSlice";
import { useState } from "react";

export function useChargeColForm({ onClose, selectedData, role }) {
  const initialChargeColDetails = {
    charge_paid_date: selectedData?.charge_paid_date || "",
    amount_type: selectedData?.amount_type || "",
    charge_type: selectedData?.charge_type || "",
    mode_of_payment: selectedData?.mode_of_payment || "",
    chit_id: selectedData?.chit_id || "",
    lot_no: selectedData?.lot_no || "",
    full_name: selectedData?.full_name || "",
    payment_type: {
      deposit_bank: selectedData?.deposit_bank || "",
      source_bank: selectedData?.source_bank || "",
      "cheque-trans_no": selectedData?.["cheque-trans_no"] || "",
      "cheque-trans_date": selectedData?.["cheque-trans_date"] || "",
    },
    cashier_comment: selectedData?.cashier_comment || "",
    cashier_executive: selectedData?.cashier_executive || "",
    charge_amount:selectedData?.charge_amount ||  "",
  };
  const [collectionValues, setCollectionValues] = useState(
    initialChargeColDetails
  );
  const dispatch = useDispatch();

  const handleChargeColChange = (e) => {
    const { name, value } = e.target;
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
    selectedData?.charge_type || collectionValues.charge_type
  );

  const handleChargeCollection = async () => {
    const payload = {
      chit_id: collectionValues.chit_id,
      lot_no: collectionValues.lot_no,
      amount_type: collectionValues.amount_type,
      charge_type: collectionValues.charge_type,
      full_name: collectionValues?.full_name,
      charge_amount: collectionValues?.charge_amount,
      mode_of_payment: collectionValues.mode_of_payment,
      charge_paid_date: collectionValues?.charge_paid_date,
      ...(["NEFT", "IMPS", "Cheque"].includes(
        collectionValues.mode_of_payment
      ) && {
        payment_type: {
          deposit_bank: collectionValues.payment_type.deposit_bank,
          "cheque-trans_no": collectionValues.payment_type["cheque-trans_no"],
          "cheque-trans_date":
            collectionValues.payment_type["cheque-trans_date"],
          ...(collectionValues.mode_of_payment === "Cheque" && {
            source_bank: collectionValues.payment_type.source_bank,
          }),
          cheque_status: "Realized",
        },
      }),
      cashier_executive: collectionValues?.cashier_executive,
      cashier_comment: collectionValues.cashier_comment,
    };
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
  };

  let handleSubmit;
  if (!selectedData?.receipt_no) {
    handleSubmit = handleChargeCollection;
  } else if (selectedData?.receipt_no) {
    handleSubmit = onApproveChargeCol;
  }
  
  let actionLabel;
  if (!selectedData?.receipt_no) {
    actionLabel = "Collect";
  } else if (selectedData?.receipt_no) {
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
  };
}
