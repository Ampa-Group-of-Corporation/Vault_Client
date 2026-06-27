import { useEffect, useState } from "react";
import Helpers from "../../utills/Helpers";
import {
  createDynamicResource,
  fetchDynamicResource,
} from "../../redux/resourceSlice";
import { useDispatch } from "react-redux";
import Cookies from "universal-cookie";
import Swal from "sweetalert2";
import moment from "moment";

export function useDividendForm({ onClose, selectedData }) {
  const initialDividentDetails = {
    chit_id: selectedData?.chit_id || "",
    amount: selectedData?.ins_dividend || 0,
    ins_no: selectedData?.ins_no || "",
    dividend_grant_date: "",
    dividend_doc: "",
  };
  const [dividendQuery, setDividentQuery] = useState(initialDividentDetails);
  const [errorValidation, setErrorValidation] = useState({});
  const dispatch = useDispatch();
  const cookies = new Cookies();
  const role = cookies.get("emp_role");

  const handleDividentChange = (e) => {
    const { name, value } = e.target;

    setDividentQuery((prev) => ({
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

    setDividentQuery((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (formType, key, file) => {
    const updateState = (setStateFunction) => {
      setStateFunction((prevData) => ({
        ...prevData,
        [key]: file || null,
      }));
    };

    if (formType === "dividend_doc") {
      updateState(setDividentQuery);

      if (file) {
        setErrorValidation((prevErrors) => {
          const updatedErrors = { ...prevErrors };
          delete updatedErrors[key];
          return updatedErrors;
        });
      }
    }
  };

  const handleResetDivident = () => {
    setDividentQuery(initialDividentDetails);
    onClose();
    setErrorValidation({});
  };

  const handleGrandDivident = async () => {
    if (
      role !== "Senior Manager-Individual" &&
      role !== "General Manager-Individual" &&
      role !== "Assistant Manager-Individual" &&
      role !== "Associates-Individual"
    ) {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to grant dividend",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return;
    }
    const { amount, dividend_doc, ...restQuerys } = dividendQuery;
    const { isValid, errorValidation } = Helpers.validateAllFields(restQuerys);
    if (!isValid) {
      setErrorValidation(errorValidation);
      console.log(errorValidation, "error validation");
      return;
    }
    const payload = {
      ...dividendQuery,
      dividend_grant_date: moment(dividendQuery.dividend_grant_date).format(
        "DD-MM-YYYY",
      ),
    };
    const finalData = Helpers.createFormData(payload);
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "grantDividend",
          params: {
            applicant_id: selectedData?.applicant_id,
            chit_id: selectedData?.chit_id,
            ins_no: selectedData?.ins_no,
          },
          data: finalData,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }),
      );
      if (response.payload.data.status === 200) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllDividends",
          }),
        );
        handleResetDivident();
      }
    } catch (e) {
      console.log(e);
    }
  };

  return {
    dividendQuery,
    errorValidation,
    handleResetDivident,
    handleFileChange,
    handleDividentChange,
    handleGrandDivident,
  };
}
