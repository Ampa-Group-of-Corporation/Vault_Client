import { useDispatch } from "react-redux";
import {
  createDynamicResource,
  fetchDynamicResource,
  updateDynamicResource,
} from "../../redux/resourceSlice";
import { useState } from "react";
import Helpers from "../../utills/Helpers";

export function useOpeningBalForm({
  onClose,
  selectedData,
  setShowForm,
  label,
}) {
  const initialOpeningBalDetails = {
    financial_year: "",
    branch: "",
    amount: "",
    type: "",
  };
  const [balanceValues, setBalanceValues] = useState(initialOpeningBalDetails);
  const [errorValidation, setErrorValidation] = useState({});
  const dispatch = useDispatch();

  const handleFormChange = (e) => {
    const { name, value } = e.target;

    setErrorValidation((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      if (value && value.toString().trim() !== "") {
        delete updatedErrors[name];
      }
      return updatedErrors;
    });

    setBalanceValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCreateOpeningBal = async () => {
    const { isValid, errorValidation } =
      Helpers.validateAllFields(balanceValues);
    if (!isValid) {
      setErrorValidation(errorValidation);
      return;
    }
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
    const { isValid, errorValidation } = Helpers.validateAllFields(balanceValues);
    if (!isValid) {
      setErrorValidation(errorValidation);
      return;
    }
    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType: "updateopeningbalance",
          data: balanceValues,
        })
      );
      if (response.payload?.data?.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType:"getAllOpeningBalance"
          })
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
