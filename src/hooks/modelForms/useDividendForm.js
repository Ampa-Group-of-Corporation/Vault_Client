import { useEffect, useState } from "react";
import Helpers from "../../utills/Helpers";
import {
  createDynamicResource,
  fetchDynamicResource,
  getResourceCode,
} from "../../redux/resourceSlice";
import { useDispatch, useSelector } from "react-redux";

export function useDividendForm({
  onClose,
  role,
  applications,
  selectedData,
  onSubmit,
}) {
  const initialDividentDetails = {
    chit_id: "",
    full_name: "",
    ins_no: "",
    lot_no: "",
    amount: "",
    granting_date: "",
    dividend_file: "",
  };
  const [dividendQuery, setDividendQuery] = useState(initialDividentDetails);
  const [errorValidation, setErrorValidation] = useState({});
  const dispatch = useDispatch();

  console.log("applications..",applications);
  

  const handleFileChange = (formType, key, file) => {
    const updateState = (setStateFunction) => {
      setStateFunction((prevData) => ({
        ...prevData,
        [key]: file || null,
      }));
    };

    if (formType === "removal_doc") {
      updateState(setDividendQuery);

      if (file) {
        setErrorValidation((prevErrors) => {
          const updatedErrors = { ...prevErrors };
          delete updatedErrors[key];
          return updatedErrors;
        });
      }
    }
  };

  useEffect(() => {
    if (selectedData) {
      setDividendQuery((prev) => ({
        ...prev,
        chit_id: selectedData?.chit_id || "",
        full_name: selectedData?.full_name || "",
        lot_no: selectedData?.lot_no || "",
        ins_no: selectedData?.ins_no || "",
        amount: selectedData?.ins_dividend || "",
        granting_date: selectedData?.granting_date || "",
      }));
    }
  }, [selectedData]);

  const handleDividendChange = (e) => {
    const { name, value } = e.target;

    setDividendQuery((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrorValidation((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      if (value && value.toString().trim() !== "") {
        delete updatedErrors[name];
      }
      return updatedErrors;
    });

    if (name === "chit_id") {
      const selectedApplication = applications?.find(
        (application) =>
          application.chit_id?.toLowerCase() === value?.toLowerCase(),
      );
      console.log("selectedApplication..",selectedApplication);
      

      if (selectedApplication) {
        setDividendQuery((prev) => ({
          ...prev,
          chit_id: selectedApplication.chit_id,
          full_name: selectedApplication.full_name,
          lot_no: selectedApplication.lot_no,
          ins_no: selectedApplication.ins_no,
          amount: selectedApplication.ins_dividend,
        }));
      }
    }
  };  

  const handleDividendSubmission = async () => {};

  const handleFormSubmission = () => {
    const isDevRole = [
      "emp_id",
      "Associates-Development",
      "Assistant Manager-Development",
      "General Manager-Development",
      "Senior Manager-Development",
    ].includes(role);

    if (isDevRole && !selectedData?.chit_id) {
      return handleDividendSubmission();
    } else {
      return onSubmit();
    }
  };

  const handleDividendFormCancel = () => {
    setDividendQuery(initialDividentDetails);
    onClose();
    setErrorValidation({});
  };
  return {
    dividendQuery,
    handleDividendChange,
    handleDividendSubmission,
    handleFormSubmission,
    handleDividendFormCancel,
    handleFileChange,
    errorValidation,
  };
}
