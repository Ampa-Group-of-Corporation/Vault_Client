import { useDispatch } from "react-redux";
import {
  createDynamicResource,
  fetchDynamicResource,
} from "../../redux/resourceSlice";
import Swal from "sweetalert2";
import { useState } from "react";

export function useChargeForm({ applications, onClose }) {
  const initialPaymentDetails = {
    chit_id: "",
    lot_no: "",
    amount_type: "Charges",
    is_igst: false,
    charge_type: "",
    total_amt: "",
    basic_amt: "",
    gst_amt: "",
    comments: "",
    amount: "",
    arbitration_fee: "",
    advocate_fee: "",
  };

  const [paymentValue, setpaymentValue] = useState(initialPaymentDetails);
  const [lotList, setLotList] = useState([]);
  const dispatch = useDispatch();

  function removeId(str) {
    return str.match(/\(([^)]+)\)/)?.[1];
  }

  const handlePaymentChanges = (e) => {
    const { name, value } = e.target;

    if (name === "chit_id") {
      const selectedChitId = value;
      const filteredApplications = applications?.filter(
        (application) =>
          application.chit_id?.toLowerCase() ===
            selectedChitId?.toLowerCase() &&
          application.app_first_approval === true &&
          application.app_final_approval === true
      );

      const applicantOptions = filteredApplications?.map(
        (application, index) => ({
          id: index,
          name: `${application.full_name} (${application.lot_no})`,
        })
      );

      setLotList(applicantOptions);
      setpaymentValue((prev) => ({
        ...prev,
        chit_id: selectedChitId,
      }));
      return;
    }

    if (name === "is_igst") {
      const isChecked = e.target.checked;
      setpaymentValue((prev) => ({ ...prev, is_igst: isChecked }));
      return;
    }

    setpaymentValue((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const selectedApplication = applications?.find(
    (app) =>
      app.chit_id?.toString().toLowerCase() ===
        paymentValue?.chit_id?.toString().toLowerCase() &&
      app.lot_no?.toString().toLowerCase() ===
        removeId(paymentValue.lot_no)?.toString().toLowerCase() &&
      app.app_first_approval === true &&
      app.app_final_approval === true
  );

  const applicantId = selectedApplication?.applicant_id;

  const handleChargeSubmit = async () => {
    const isIndividualCharge =
      paymentValue.charge_type === "Notice Charge" ||
      paymentValue.charge_type === "Suit Charge";

    const chargeType = isIndividualCharge
      ? paymentValue.charge_type
      : paymentValue.charge_type === "Incidental Charges"
      ? "Incidental Charges"
      : "Property Advocate Charges";
    const basicCharges = ["Notice Charge", "Incidental Charges"];
    const isBasicCharge = basicCharges.includes(paymentValue.charge_type);
    const payload = {
      chit_id: paymentValue.chit_id,
      lot_no: removeId(paymentValue?.lot_no),
      amount_type: "Charges",
      comments: paymentValue.comments,
      ...(isBasicCharge && { is_igst: paymentValue.is_igst }),
      charge_values: isBasicCharge
        ? {
            basic_amt: Number(paymentValue.basic_amt || 0),
            gst_amt: Number(paymentValue.gst_amt || 0),
            total_amt:
              Number(paymentValue.basic_amt || 0) +
              Number(paymentValue.gst_amt || 0),
          }
        : {
            arbitration_fee: Number(paymentValue.arbitration_fee || 0),
            advocate_fee: Number(paymentValue.advocate_fee || 0),
            paper_publication_fee: {
              basic_amt: Number(paymentValue.basic_amt || 0),
              gst_amt: Number(paymentValue.gst_amt || 0),
              total_amt:
                Number(paymentValue.basic_amt || 0) +
                Number(paymentValue.gst_amt || 0),
              is_igst: paymentValue.is_igst,
            },
          },
      charge_type: chargeType,
    };
    const resourceType = isIndividualCharge
      ? "createIndividualCharges"
      : "createPaymentCharges";
    const getChargesResource = isIndividualCharge
      ? "getAllIndividualCharges"
      : "getAllPaymentCharges";
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: resourceType,
          params: { applicant_id: applicantId },
          data: payload,
        })
      );
      if (response.payload?.data?.status === 201) {
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllApplications" })
        );
        await dispatch(
          fetchDynamicResource({ resourceType: getChargesResource })
        );
        onClose();
        setpaymentValue(initialPaymentDetails);
      }
    } catch (error) {
      console.error("An error occurred:", error);
      Swal.fire({
        title: "Error",
        text:
          error.response?.data?.message ||
          error.message ||
          "Something went wrong. Please try again.",
        icon: "error",
        confirmButtonText: "OK",
      });
    }
  };

  const handleCancel = () => {
    setpaymentValue(initialPaymentDetails);
    onClose();
  };
  return {
    paymentValue,
    lotList,
    handlePaymentChanges,
    handleChargeSubmit,
    handleCancel,
  };
}
