import { useDispatch } from "react-redux";
import {
  createDynamicResource,
  fetchDynamicResource,
  updateDynamicResource,
} from "../../redux/resourceSlice";
import { useState } from "react";
import Helpers from "../../utills/Helpers";

export function useAccountHeadForm({
  onClose,
  selectedData,
  setShowForm,
  label,
}) {
  const initialAccountingDetails = {
    branch: "",
    account_name: "",
    account_type: "",
    sub_ledger: "",
    report_type: "",
    is_bank: "",
  };
  const [accountingValues, setAccountingValues] = useState(initialAccountingDetails);
  const [selectedDocuments, setSelectedDocuments] = useState([]);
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

    setAccountingValues((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (name === "sub_ledger") {
      setSelectedDocuments(value); // correct value is array
    }
  };

  const CreateAccountingHead = async () => {
    const { isValid, errorValidation } =
      Helpers.validateAllFields(accountingValues);
    if (!isValid) {
      setErrorValidation(errorValidation);
      return;
    }
    console.log(accountingValues, "create balance values");
    // try {
    //   const response = await dispatch(
    //     createDynamicResource({
    //       resourceType: "createopeingbalance",
    //       data: accountingValues,
    //     })
    //   );
    //   if (response.payload?.data?.status === 200) {
    //     onClose();
    //     await fetchDynamicResource({
    //       resourceType: "getAllOpeningBalance",
    //     });
    //     setShowForm(false);
    //     setAccountingValues(initialOpeningBalDetails);
    //   }
    // } catch (error) {
    //   console.error("An error occurred:", error);
    // }
  };
  const UpdateAccountingDetails = async (value) => {
    const { isValid, errorValidation } =
      Helpers.validateAllFields(accountingValues);
    if (!isValid) {
      setErrorValidation(errorValidation);
      return;
    }
    try {
      const response = await dispatch(
        updateDynamicResource({
          resourceType: "updateopeningbalance",
          data: accountingValues,
        })
      );
      if (response.payload?.data?.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllOpeningBalance",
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
    setAccountingValues(initialAccountingDetails);
    onClose();
    setErrorValidation({});
    setSelectedDocuments([]);
  };

  return {
    accountingValues,
    selectedData,
    handleFormChange,
    CreateAccountingHead,
    handleClearForm,
    UpdateAccountingDetails,
    errorValidation,
    selectedDocuments,
  };
}
