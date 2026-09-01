import { useDispatch, useSelector } from "react-redux";
import {
  createDynamicResource,
  fetchDynamicResource,
  getResourceCode,
  updateDynamicResource,
} from "../../redux/resourceSlice";
import { useEffect, useState } from "react";
import Helpers from "../../utills/Helpers";
import Swal from "sweetalert2";
import Cookies from "universal-cookie";

export function useOpeningBalForm({
  onClose,
  selectedData,
  setShowForm,
  label,
  dropDownData,
}) {
  // Get current financial year
  const getCurrentFinancialYear = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth() + 1;

    if (month >= 4) {
      return `${year} - ${year + 1}`;
    }

    return `${year - 1} - ${year}`;
  };

  const currentFinancialYear = getCurrentFinancialYear();

  const initialOpeningBalDetails = {
    financial_year: currentFinancialYear,
    branch: "",
    amount: "",
    acc_code: "",
    entry_type: "",
  };

  const [balanceValues, setBalanceValues] = useState(initialOpeningBalDetails);

  const [errorValidation, setErrorValidation] = useState({});

  const dispatch = useDispatch();

  const cookies = new Cookies();
  const role = cookies.get("emp_role");
  const empId = cookies.get("emp_id");

  const getAllAccHeaders = useSelector((state) =>
    getResourceCode(state, "getAccounts"),
  );

  useEffect(() => {
    if (!getAllAccHeaders) {
      dispatch(
        fetchDynamicResource({
          resourceType: "getAccounts",
        }),
      );
    }
  }, [dispatch, getAllAccHeaders]);

  const options = (getAllAccHeaders?.data || []).map((item) => ({
    id: item.acc_code,
    name: item.acc_name,
  }));

  const handleFormChange = (e) => {
    const { name, value } = e.target;

    // Clear validation error for changed field
    setErrorValidation((prevErrors) => {
      const updatedErrors = { ...prevErrors };

      if (
        value !== undefined &&
        value !== null &&
        value.toString().trim() !== ""
      ) {
        delete updatedErrors[name];
      }

      return updatedErrors;
    });

    if (name === "branch") {
      setBalanceValues((prev) => ({
        ...prev,
        acc_code: "",
      }));
    }

    // Update form state
    setBalanceValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCreateOpeningBal = async () => {
    /*
    if (
      role !== "Senior Manager-Accounts" &&
      role !== "General Manager-Accounts" &&
      role !== "Assistant Manager-Accounts" &&
      role !== "Associates-Accounts"
    ) {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to create opening balance",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return;
    }
    */

    /*
    const { isValid, errorValidation } =
      Helpers.validateAllFields(balanceValues);

    if (!isValid) {
      setErrorValidation(errorValidation);
      return;
    }
    */

    const payload = {
      // ...balanceValues,
      acc_code: balanceValues.acc_code,
      opening_balance: Number(balanceValues.amount),
      financial_year: balanceValues.financial_year,
      opening_balance_type:
        balanceValues.entry_type === "credit" ? "profit" : "loss",
      emp_id: empId,
    };

    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "createOpeningBalance",
          data: payload,
        }),
      );

      if (response.payload?.data?.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllOpeningBalance",
          }),
        );

        onClose();
        setShowForm(false);
        setBalanceValues(initialOpeningBalDetails);
      }
    } catch (error) {
      console.error("An error occurred:", error);
    }
  };

  const handleUpdateOpeningBal = async () => {
    if (
      role !== "Senior Manager-Accounts" &&
      role !== "General Manager-Accounts" &&
      role !== "Assistant Manager-Accounts" &&
      role !== "Associates-Accounts"
    ) {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to update opening balance",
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
        setShowForm(false);
      }
    } catch (error) {
      console.error("An error occurred:", error);
    }
  };

  const handleClearForm = () => {
    setBalanceValues(initialOpeningBalDetails);
    setErrorValidation({});
    onClose();
  };

  return {
    balanceValues,
    selectedData,
    handleFormChange,
    handleCreateOpeningBal,
    handleClearForm,
    handleUpdateOpeningBal,
    errorValidation,
    options,
  };
}
