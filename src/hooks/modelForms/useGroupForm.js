import { useState } from "react";
import Helpers from "../../utills/Helpers";
import {
  createDynamicResource,
  fetchDynamicResource,
} from "../../redux/resourceSlice";
import { useDispatch } from "react-redux";
import Swal from "sweetalert2";
import { toast } from "react-toastify";

export function useGroupForm({ onClose, role, selectedData }) {
  const initialGroupDetails = {
    chit_id: "",
    amount: "",
    monthly_due: "",
    branch: "",
    duration_type: "",
    member: "",
    is_employee_chit: false,
    admin_decision_date: "",
  };
  const [seriesCreation, setSeriesCreation] = useState(initialGroupDetails);
  const [errorValidation, setErrorValidation] = useState({});
  const [convertAmount, setConvertAmount] = useState("");
  const dispatch = useDispatch();

  const MAX_MEMBER_LIMIT = 100;

  const handleChange = (e) => {
    const { name, type, value } = e.target;
    const newValue = type === "checkbox" ? e.target.checked : value;

    // Common error clearing logic
    setErrorValidation((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      if (newValue && newValue.toString().trim() !== "") {
        delete updatedErrors[name];
      }
      return updatedErrors;
    });

    if (name === "member") {
      const memberCount = Number(newValue);
      if (newValue && (memberCount <= 0 || memberCount > MAX_MEMBER_LIMIT)) {
        return;
      }
    }

    // if (name === "amount") {
    //   setConvertAmount(newValue);
    //   setSeriesCreation((prev) => ({
    //     ...prev,
    //     amount: newValue,
    //     monthly_due: "",
    //   }));
    //   return;
    // }

    if (name === "monthly_due") {
      const amount = Number(seriesCreation.amount || convertAmount || 0);
      const monthlyDue = Number(newValue);
      if (newValue && monthlyDue > amount) {
        return;
      }
    }

    // if (name === "chit_id") {
    //   if (/\s/.test(newValue) || /[^a-zA-Z0-9.]/.test(newValue)) return;

    //   if (newValue === "") {
    //     setSeriesCreation((prev) => ({
    //       ...prev,
    //       chit_id: "",
    //       monthly_due: "",
    //     }));
    //     setConvertAmount(0);
    //     return;
    //   }

    //   const alphabets = newValue.match(/[a-zA-Z]/g) || [];
    //   if (alphabets.length > 1) return;

    //   if (
    //     alphabets.length === 1 &&
    //     !["K", "L", "C", "B", "M"].includes(alphabets[0].toUpperCase())
    //   ) {
    //     return;
    //   }

    //   setSeriesCreation((prev) => ({
    //     ...prev,
    //     chit_id: newValue,
    //     monthly_due: "",
    //   }));

    //   if (
    //     alphabets.length === 1 &&
    //     /^[0-9]*\.?[0-9]*[a-zA-Z]$/.test(newValue)
    //   ) {
    //     const convertedValue = Helpers.convertToNumericValue(newValue);
    //     setConvertAmount(Number(convertedValue).toFixed());
    //   } else if (alphabets.length === 0) {
    //     setConvertAmount(0);
    //   }
    //   return;
    // }

    setSeriesCreation((prev) => ({ ...prev, [name]: newValue }));
  };

  const handleSubmit = async () => {
    if (
      role !== "Senior Manager-Development" &&
      role !== "General Manager-Development" &&
      role !== "Associates-Development" &&
      role !== "Assistant Manager-Development"
    ) {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to create an application",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return;
    }

    const updatedData = {
      chit_id: `MC${seriesCreation.chit_id}`.toUpperCase(),
      amount: seriesCreation?.amount,
      monthly_due: seriesCreation?.monthly_due,
      branch: seriesCreation?.branch,
      is_employee_chit: seriesCreation?.is_employee_chit,
      member: seriesCreation?.member,
      duration_type: seriesCreation?.duration_type,
      created_by: role,
      is_group_fee: true,
      is_transferfee: true,
    };

    const { isValid, errorValidation } = Helpers.validateAllFields(updatedData);
    const combinedErrors = { ...errorValidation };

    if (!seriesCreation?.chit_id) {
      combinedErrors.chit_id = "Chit ID is required *";
    }
    if (!isValid || !seriesCreation?.chit_id) {
      setErrorValidation(combinedErrors);
      return;
    }
    const payload = {
      ...updatedData,
      amount: Number(seriesCreation?.amount),
      monthly_due: Number(seriesCreation?.monthly_due),
    };
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "createGroup",
          data: payload,
        }),
      );
      if (response?.payload.data.status === 200) {
        setSeriesCreation({
          chit_id: "",
          amount: "",
          monthly_due: "",
          member: "",
          duration_type: "",
          branch: "",
        });
        setConvertAmount("");
        await dispatch(fetchDynamicResource({ resourceType: "getAllChits" }));
        await dispatch(fetchDynamicResource({ resourceType: "getGroups" }));
        onClose();
      } else {
        console.error(
          "Error submitting form:",
          response?.message || "Unknown error",
        );
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };
  const handleAdminDecision = async (isApproved) => {
    const payload = {
      is_admin_decision: isApproved,
      admin_decision_date: seriesCreation?.admin_decision_date,
    };

    const { isValid, errorValidation } = Helpers.validateAllFields(payload);
    const combinedErrors = { ...errorValidation };
    if (!isValid) {
      setErrorValidation(combinedErrors);
      return;
    }
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "adminDecision",
          params: {
            group_id: selectedData?.group_id,
          },
          data: payload,
        }),
      ).unwrap();
      if (response?.data?.status === 200) {
        await dispatch(fetchDynamicResource({ resourceType: "getGroups" }));
        onClose();
      } else {
        console.error(
          `Failed to ${isApproved ? "approve" : "reject"} admin:`,
          response?.message || "Unknown error",
        );
      }
    } catch (error) {
      console.error(
        `Error while ${isApproved ? "approving" : "rejecting"} admin:`,
        error,
      );
    }
  };
  const handleClearForm = () => {
    setSeriesCreation(initialGroupDetails);
    setConvertAmount("");
    onClose();
    setErrorValidation({});
  };

  return {
    seriesCreation,
    convertAmount,
    handleChange,
    handleSubmit,
    handleAdminDecision,
    handleClearForm,
    errorValidation,
  };
}
