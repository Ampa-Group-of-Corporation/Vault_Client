import { useDispatch } from "react-redux";
import {
  createDynamicResource,
  fetchDynamicResource,
  updateDynamicResource,
} from "../../redux/resourceSlice";
import { useState } from "react";
import Helpers from "../../utills/Helpers";
import moment from "moment";
import Swal from "sweetalert2";
import Cookies from "universal-cookie";

export function useChargeForm({
  applications,
  onClose,
  selectedData,
  employee,
  employee_id,
}) {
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
    incidental_charge_value: {
      basic_amt: "",
      gst_amt: "",
      total_amt: "",
      is_igst: false,
      charge_type: "",
    },
    property_advocate_charge_value: {
      basic_amt: "",
      gst_amt: "",
      total_amt: "",
      is_igst: false,
      charge_type: "",
    },
  };

  const [paymentValue, setpaymentValue] = useState(initialPaymentDetails);
  const [lotList, setLotList] = useState([]);
  const [errorValidation, setErrorValidation] = useState({});
  const dispatch = useDispatch();
  const cookies = new Cookies();
  const role = cookies.get("emp_role");

  const resetForm = () => {
    setpaymentValue(initialPaymentDetails);
    setLotList([]);
    setErrorValidation({});
  };

  function removeId(str) {
    return str.match(/\(([^)]+)\)/)?.[1];
  }

  function removeName(str) {
    return str.split("(")[0].trim();
  }

  const isIncidental =
    selectedData?.[2]?.charge_type === "Incidental Charges"
      ? selectedData?.[2]?.incidental_charge_value
      : selectedData?.[2]?.property_advocate_charge_value;

  const handlePaymentChanges = (e) => {
    if (selectedData?.[2]?.charge_type || isIncidental?.charge_type) {
      return;
    }
    const { name, value } = e.target;

    setErrorValidation((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      if (value && value.toString().trim() !== "") {
        delete updatedErrors[name];
      }
      return updatedErrors;
    });

    if (name === "chit_id") {
      const selectedChitId = value;
      const filteredApplications = applications?.filter(
        (application) =>
          application.chit_id?.toLowerCase() ===
            selectedChitId?.toLowerCase() &&
          application.app_status === "Final Level Approved",
      );

      const applicantOptions = filteredApplications?.map(
        (application, index) => ({
          id: index,
          name: `${application.full_name} (${application.lot_no})`,
        }),
      );

      const sortedData = applicantOptions?.sort((a, b) => {
        const numA = Number(a.name.match(/MFC-(\d+)/)?.[1] || 0);
        const numB = Number(b.name.match(/MFC-(\d+)/)?.[1] || 0);
        return numA - numB;
      });
      
      const winningApplicants = sortedData?.filter((applicant) => {
        const applicantName = removeName(applicant.name);
        const applicantLotNo = applicant.name.match(/\(([^)]+)\)/)?.[1]?.trim();
        return selectedData?.[1]?.some((winner) => {
          return (
            winner?.full_name?.trim() === applicantName &&
            winner?.lot_no?.trim() === applicantLotNo
          );
        });
      });
      setLotList(winningApplicants);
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
      app.app_status === "Final Level Approved",
  );

  const applicantId = selectedApplication?.applicant_id;

  const handleChargeSubmit = async () => {
    if (
      role !== "Assistant Manager-Payment" &&
      role !== "General Manager-Payment" &&
      role !== "Cashier-Collection" &&
      role !== "Branch Manager-Collection" &&
      role !== "Senior Manager-Individual" &&
      role !== "General Manager-Individual"
    ) {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to add charges",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return;
    }
    const isIndividualCharge = ["Notice Charge", "Suit Charge"];
    const paymentCharge = ["Incidental Charges", "Property Advocate Charges"];
    const basicCharges = [isIndividualCharge?.[0], ...paymentCharge];
    const isBasicCharge = basicCharges.includes(paymentValue.charge_type);
    const payload = {
      chit_id: paymentValue.chit_id,
      lot_no: removeId(paymentValue?.lot_no),
      full_name: removeName(paymentValue?.lot_no),
      amount_type: "charges",
      comments: paymentValue.comments,
      created_by: employee,
      created_by_id: employee_id,
      charge_type:
        paymentValue.incidental_charge_value.charge_type ||
        paymentValue.property_advocate_charge_value.charge_type ||
        paymentValue.charge_type,

      charge_values: isBasicCharge
        ? {
            basic_amt: Number(paymentValue.basic_amt),
            gst_amt: Number(paymentValue.gst_amt),
            total_amt:
              Number(paymentValue.basic_amt) + Number(paymentValue.gst_amt),
            is_igst: paymentValue.is_igst,
          }
        : {
            arbitration_fee: Number(paymentValue.arbitration_fee),
            advocate_fee: Number(paymentValue.advocate_fee),
            paper_publication_fee: {
              basic_amt: Number(paymentValue.basic_amt),
              gst_amt: Number(paymentValue.gst_amt),
              total_amt:
                Number(paymentValue.basic_amt) + Number(paymentValue.gst_amt),
              is_igst: paymentValue.is_igst,
            },
          },
    };
    const resourceType = isIndividualCharge.includes(paymentValue.charge_type)
      ? "createIndividualCharges"
      : "createPaymentCharges";
    const getChargesResource = isIndividualCharge.includes(
      paymentValue.charge_type,
    )
      ? "getAllIndividualCharges"
      : "getAllPaymentCharges";

    const commonFields = {
      chit_id: paymentValue.chit_id,
      lot_no: paymentValue.lot_no,
      charge_type: paymentValue.charge_type,
      comments: paymentValue.comments,
    };

    const chargeFields = isBasicCharge
      ? {
          basic_amt: paymentValue.basic_amt,
          ...(paymentCharge.includes(paymentValue.charge_type) && {
            gst_amt: paymentValue.gst_amt,
          }),
        }
      : {
          arbitration_fee: paymentValue.arbitration_fee,
          advocate_fee: paymentValue.advocate_fee,
          basic_amt: paymentValue.basic_amt,
          // gst_amt: paymentValue.gst_amt,
        };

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
          resourceType: resourceType,
          params: { applicant_id: applicantId },
          data: payload,
        }),
      );
      if (response.payload?.data?.status === 201) {
        // await dispatch(
        //   fetchDynamicResource({ resourceType: "getAllApplicationDetails" }),
        // );
        await dispatch(
          fetchDynamicResource({ resourceType: getChargesResource }),
        );
        resetForm();
        onClose();
      }
    } catch (error) {
      console.error("An error occurred:", error);
    }
  };

  const handleRemoveCharge = async (id, type) => {
    const payload = {
      applicant_id: id,
      charge_type: type === "Incidental Charges" ? "IC" : "PV",
    };
    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType: "deletePaymentCharge",
          data: payload,
        }),
      );
      if (response.payload.data.status === 200) {
        onClose();
        await dispatch(
          fetchDynamicResource({ resourceType: "getAllPaymentCharges" }),
        );
      }
    } catch (e) {
      console.log(e);
    }
  };

  const handleCancel = () => {
    resetForm();
    onClose();
  };

  return {
    paymentValue,
    lotList,
    handlePaymentChanges,
    handleChargeSubmit,
    handleCancel,
    errorValidation,
    resetForm,
    handleRemoveCharge,
  };
}
