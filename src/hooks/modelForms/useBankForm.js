import { useState } from "react";
import dayjs from "dayjs";
import Helpers from "../../utills/Helpers";
import {
  createDynamicResource,
  fetchDynamicResource,
} from "../../redux/resourceSlice";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

export function useBankForm({ onClose, dropDownData, role }) {
  const initialBankData = {
    deposit_bank_name: "",
    branch: "Mayiladuthurai",
    type_ac: "Fixed Deposit",
    ac_no: "",
    address: "",
    chit_id: "",
    cheque_issued_from: "",
    deposit_amt: "",
    deposit_date: "",
    maturity_date: "",
    interest: "",
    interest_mode: "",
    banking_status: "",
  };
  const [bankDetails, setBankDetails] = useState(initialBankData);
  const [errorValidation, setErrorValidation] = useState({});
  const [maturityDate, setMaturityDate] = useState(null);
  const dispatch = useDispatch();

  const handleBankchange = (e) => {
    const { name, value } = e.target;
    if (name === "deposit_bank_name") {
      if (value === "CUB Bank") {
        setBankDetails((prev) => ({
          ...prev,
          address:
            "City Union Bank Ltd No 45  Pattamangala Street,Mayiladuthurai,Mayiladuthurai,609001",
        }));
      } else if (value === "The Karur Vysya Bank") {
        setBankDetails((prev) => ({
          ...prev,
          address:
            "The Karur Vysya Bank Ltd,NO.82, Town Extension Road,(Opp.Hotel Pams Road),Mayiladuthurai 609 001.",
        }));
      }
    }
    if (name === "chit_id") {
      if (value) {
        const bankDetails = dropDownData[5]?.find(
          (item) => item.chit_id === value,
        )?.bankDetails;

        if (bankDetails && bankDetails.length > 0) {
          return Helpers.notifyInfo(
            "This chit already has associated bank details.",
          );
        }
      }
    }
    if (name === "deposit_date") {
      setMaturityDate(dayjs(value));
    }
    setErrorValidation((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      if (value && value.toString().trim() !== "") {
        delete updatedErrors[name];
      }
      return updatedErrors;
    });
    setBankDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleBankDetailSave = async () => {
    const { isValid, errorValidation } = Helpers.validateAllFields(bankDetails);

    if (bankDetails.ac_no.length < 8 || bankDetails.ac_no.length > 18) {
      toast.error("Account number must be between 8 and 18 digits");
      return;
    }
    if (!isValid) {
      setErrorValidation(errorValidation);
      return;
    }
    const postData = {
      ...bankDetails,
      created_by: role,
    };
    try {
      const response = await dispatch(
        createDynamicResource({
          resourceType: "createBankDetails",
          data: postData,
        }),
      );
      if (response.payload.data.status === 201) {
        await dispatch(
          fetchDynamicResource({
            resourceType: "getAllBankDetails",
          }),
        );
        await dispatch(
          fetchDynamicResource({
            resourceType: "getGroups",
          }),
        );
        setBankDetails(initialBankData);
        onClose();
        setErrorValidation({});
      }
    } catch (e) {
      console.log(e, "something is wrong");
    }
  };

  const handleCancelBank = () => {
    setBankDetails(initialBankData);
    setErrorValidation({});
    onClose(false);
  };

  return {
    bankDetails,
    errorValidation,
    maturityDate,
    handleBankchange,
    handleBankDetailSave,
    handleCancelBank,
  };
}
