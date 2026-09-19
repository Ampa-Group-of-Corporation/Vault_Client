import { useDispatch } from "react-redux";
import {
  createDynamicResource,
  fetchDynamicResource,
  updateDynamicResource,
} from "../../redux/resourceSlice";
import { useState } from "react";
import Helpers from "../../utills/Helpers";
import Cookies from "universal-cookie";

export function useAccountHeadForm({
  onClose,
  selectedData,
  setShowForm,
  dropDownData,
}) {
  const initialAccountingDetails = {
    branch: "",
    acc_name: "",
    acc_entry: "",
    subledger: "",
    report_type: "",
  };
  const [accountingValues, setAccountingValues] = useState(
    initialAccountingDetails,
  );
  const [selectedDocuments, setSelectedDocuments] = useState([]);
  const [errorValidation, setErrorValidation] = useState({});
  const dispatch = useDispatch();
  const cookies = new Cookies();
  const employee_id = cookies.get("emp_id");
  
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
    // if (name === "subledger") {
    //   setSelectedDocuments(value); // correct value is array
    // }
  };

  const CreateAccountingHead = async () => {
    // const { isValid, errorValidation } =
    //   Helpers.validateAllFields(accountingValues);
    // if (!isValid) {
    //   setErrorValidation(errorValidation);
    //   return;
    // }

    const payload = {
      ...accountingValues,
      emp_id: employee_id,
    };
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "createAccount",
          data: payload,
        }),
      );
      if (response.payload?.data?.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAccounts",
          }),
        );
        onClose();
        setShowForm(false);
        setAccountingValues(initialAccountingDetails);
      }
    } catch (error) {
      console.error("An error occurred:", error);
    }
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
