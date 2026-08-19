import { useDispatch } from "react-redux";
import {
  createDynamicResource,
  fetchDynamicResource,
  updateDynamicResource,
} from "../../redux/resourceSlice";
import { useState } from "react";
import Helpers from "../../utills/Helpers";
import Swal from "sweetalert2";
import Cookies from "universal-cookie";

export function useOpeningBalForm({
  onClose,
  selectedData,
  setShowForm,
  label,
  dropDownData
}) {
  const initialOpeningBalDetails = {
    financial_year: "",
    branch: "",
    amount: "",
    acc_code: "",
  };
  const [balanceValues, setBalanceValues] = useState(initialOpeningBalDetails);
  const [errorValidation, setErrorValidation] = useState({});
  const dispatch = useDispatch();
  const cookies = new Cookies();
  const role = cookies.get("emp_role");

  const handleFormChange = (e) => {
    const { name, value } = e.target;

    setErrorValidation((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      if (value && value.toString().trim() !== "") {
        delete updatedErrors[name];
      }
      return updatedErrors;
    });

    if (name === "acc_code") {
      const selectedOption = dropDownData?.[2]?.find((opt) => opt.id === value);

      setBalanceValues((prev) => ({
        ...prev,
        acc_code: value,
      }));
      return;
    }

    setBalanceValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCreateOpeningBal = async () => {
    // if (
    //   role !== "Senior Manager-Accounts" &&
    //   role !== "General Manager-Accounts" &&
    //   role !== "Assistant Manager-Accounts" &&
    //   role !== "Associates-Accounts"
    // ) {
    //   Swal.fire({
    //     title: "Warning",
    //     text: "You are not authorized to rejected the application",
    //     icon: "warning",
    //     confirmButtonText: "Ok",
    //   });
    //   return;
    // }
    // const { isValid, errorValidation } =
    //   Helpers.validateAllFields(balanceValues);
    // if (!isValid) {
    //   setErrorValidation(errorValidation);
    //   return;
    // }
    console.log(balanceValues, "create balance values");
    // try {
    //   const response = await dispatch(
    //     createDynamicResource({
    //       resourceType: "createopeingbalance",
    //       data: balanceValues,
    //     })
    //   );
    //   if (response.payload?.data?.status === 200) {
    //     onClose();
    //     await fetchDynamicResource({
    //       resourceType: "getAllOpeningBalance",
    //     });
    //     setShowForm(false);
    //     setBalanceValues(initialOpeningBalDetails);
    //   }
    // } catch (error) {
    //   console.error("An error occurred:", error);
    // }
  };
  const handleUpdateOpeningBal = async (value) => {
    if (
      role !== "Senior Manager-Accounts" &&
      role !== "General Manager-Accounts" &&
      role !== "Assistant Manager-Accounts" &&
      role !== "Associates-Accounts"
    ) {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to rejected the application",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return;
    }
    const { isValid, errorValidation } =
      Helpers.validateAllFields(balanceValues);
    if (!isValid) {
      setErrorValidation(errorValidation);
      return;
    }
    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType: "updateopeningbalance",
          data: balanceValues,
        }),
      );
      if (response.payload?.data?.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllOpeningBalance",
          }),
        );
        onClose();
        setShowForm();
      }
    } catch (error) {
      console.error("An error occurred:", error);
    }
  };

  const handleClearForm = () => {
    setBalanceValues(initialOpeningBalDetails);
    onClose();
    setErrorValidation({});
  };

  return {
    balanceValues,
    selectedData,
    handleFormChange,
    handleCreateOpeningBal,
    handleClearForm,
    handleUpdateOpeningBal,
    errorValidation,
  };
}
